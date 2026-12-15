# TCC Cats Backend

Backend for a cat feeding system. It manages owners, cats, bowls, feeding rules and access assignments, and compares cat images to decide whether a cat can access a bowl. It also records photos of identification attempts. A frontend and a production-ready hardware controller are not included in this repository.

## Stack

| Component | Technology and role |
| --- | --- |
| API | Node.js, TypeScript, Express 5 and HTTPS |
| Database | MongoDB and Mongoose |
| Authentication | JSON Web Tokens in HTTP-only cookies |
| Images | Multer, local filesystem, Sharp and Amazon S3 |
| Recognition | Python, PyTorch, torchvision and Pillow; Siamese network with a ResNet-18 backbone |
| Tooling | Docker Compose, tsup, nodemon, Jest, ts-jest and Supertest |

## How it works

1. An owner registers and logs in. The API issues a one-hour JWT in a secure cookie.
2. The owner registers cats and bowls, creates feeding rules, uploads reference photos for the cats, and creates assignments linking a cat, bowl and rule.
3. A device sends an image to `POST /image`. The backend looks up the bowl and its assigned cats, loads their reference photos, and sends the images to a Python subprocess.
4. The Siamese model generates embeddings and compares them using Euclidean distance. The backend chooses the closest result below the current threshold of `0.242`.
5. For a match, the rule's time window is checked against the assignment's last recorded access. A successful attempt updates that timestamp. Attempts that reach the logging step save an image to S3 and metadata to MongoDB.
6. The owner can retrieve log entries and temporary S3 URLs through the API.

A rule's `window` is measured in hours and must be between 3 and 8. A `quantity` is stored with the rule, but the current activation check only enforces the time window; it does not dispense or measure food. A successful `/image` response contains the matched reference image, rather than a hardware control command.

## Project layout

```text
src/
  web/                      Express routes and HTTPS server
  domain/entities/          Cats, bowls, rules and other domain objects
  application/usecase/      Application operations and activation workflow
  infra/database/           MongoDB connection
  infra/repositories/       MongoDB, S3 and recognition adapters
  infra/repositories_interface/  Repository contracts
  infra/mapper/             Persistence/domain mappings
  infra/filesystem/         Local photo paths
  types/                    Shared types and value objects
vc/                         Python recognition script, network and model weights
_test/                      Jest/Supertest integration tests
certs/                      Local HTTPS certificate and key
docker-compose.yml          Local MongoDB service
```

Routes in `CreateApp.ts` construct use cases with repository implementations. Use cases coordinate domain objects through repository interfaces; Mongoose repositories persist records, while separate adapters handle S3, local files and the Python process.

## Local setup

### Prerequisites

- Node.js and npm, using a recent Node.js release compatible with the dependencies.
- Docker and Docker Compose, or a MongoDB instance configured to match the connection below.
- Python with `venv` and pip for image recognition. `vc/requirements.txt` pins PyTorch and other packages, including NVIDIA CUDA packages, so installation can be large and platform-dependent.
- An S3 bucket and credentials with permission to put and get objects for activation logging and log URLs.
- An HTTPS certificate and key at the paths used by `src/web/index.ts`. Local development files are included; use certificates appropriate for your environment.

Run commands from the repository root: the server reads certificate paths relative to it, and the Python script loads the model weights relative to the working directory.

1. Install Node dependencies and start MongoDB:

   ```bash
   npm ci
   docker compose up -d
   ```

   Compose exposes MongoDB on `localhost:27017` with username `admin` and password `adminpassword`. The connection string is hard-coded in `src/infra/database/DatabaseConnection.ts`; changing the Compose credentials also requires changing that file. The Docker volume persists database data.

2. Create the Python environment and install recognition dependencies:

   ```bash
   python3 -m venv vc/.venv
   vc/.venv/bin/python -m pip install -r vc/requirements.txt
   ```

   On Windows, use the Python executable under `vc\.venv\Scripts`. The model initializes a pretrained torchvision ResNet-18, which may download backbone weights on first use if they are not cached. Project-specific weights are loaded from `vc/model/siamese_model_v4.pth`.

3. Copy `.env.example` to `.env` and create a local photo directory:

   ```bash
   cp .env.example .env
   mkdir -p storage/image
   ```

   Set these values in `.env`:

   | Variable | Purpose | Example |
   | --- | --- | --- |
   | `JWT_SECRET` | Secret for signing and verifying login tokens | A long, random secret |
   | `PHOTO_STORAGE_BASE` | Base directory for local reference photos | `./storage` |
   | `MODEL_VENV` | Python executable path, not the environment directory | `./vc/.venv/bin/python` |
   | `MODEL_PATH` | Recognition script passed to Python | `./vc/recognition.py` |
   | `BUCKET_NAME` | S3 bucket for event images | Your bucket name |
   | `BUCKET_REGION` | AWS region of the bucket | Your bucket region |
   | `ACCESS_KEY` | AWS access key ID | Your access key ID |
   | `SECRET_ACCESS_KEY` | AWS secret access key | Your secret access key |

   Keep `.env` and credentials private. The photo directory must be writable by the server. S3 and Python are used by recognition and logging; `PHOTO_STORAGE_BASE` is needed when the app is created.

4. Start the development server:

   ```bash
   npm start
   ```

   This watches and builds the server with tsup and restarts it with nodemon. The API listens at `https://localhost:7770`. Trust the local certificate in your client or configure your client for your development certificate. Run `npm run build` for a one-off build in `dist/`.

## API

Except for `/test`, `/owner`, `/login` and `/image`, routes require the `token` cookie set by login. Browser clients must send credentials. CORS currently permits only `https://localhost:5173` and `https://127.0.0.1:5173`; cookies are `Secure`, `HttpOnly` and `SameSite=None`. Missing tokens return 401 and invalid tokens return 403. Most route errors return 400.

| Method and path | Purpose | Request details |
| --- | --- | --- |
| `GET /test` | Connectivity check | No body |
| `POST /owner` | Register an owner | JSON: `name`, `email`, `password`, `address` with `cep`, `numero`, `complemento` |
| `POST /login` | Log in and set cookie | JSON: `email`, `password` |
| `POST /bowl` | Create a bowl | JSON: `typeOfFood`, `location`, `id_hardware` |
| `GET /bowl` | List the owner's bowls | No body |
| `PUT /bowl` | Update a bowl | JSON: `id`, `typeOfFood`, `location`, `id_hardware` |
| `DELETE /bowl/:id` | Delete a bowl | Bowl ID in path |
| `POST /gato` | Create a cat | JSON: `name`, `age` |
| `GET /gato` | List the owner's cats | No body |
| `PUT /gato` | Update a cat | JSON: `id`, `name`, `age` |
| `DELETE /gato/:id` | Delete a cat | Cat ID in path |
| `POST /rules` | Create a feeding rule | JSON: `name`, `window`, `quantity` |
| `GET /rules` | List the owner's rules | No body |
| `PUT /rules` | Update a rule | JSON: `id`, `name`, `window`, `quantity`, `id_cat` |
| `DELETE /rules/:id` | Delete a rule | Rule ID in path |
| `POST /access` | Assign a cat and rule to a bowl | JSON: `id_gato`, `id_bowl`, `id_rule` |
| `GET /access` | List the owner's assignments | No body |
| `DELETE /access/:id` | Delete an assignment | Access ID in path |
| `POST /photoresource` | Upload a reference photo | Multipart fields: `image` file and `id_resource` (cat ID) |
| `GET /gato/photo/:id` | Read a cat's reference photo | Cat ID in path |
| `GET /log/:date` | Retrieve photo logs | `date` is a Unix timestamp in milliseconds; returns records strictly after that instant, with status, date and S3 URL |
| `POST /image` | Identify a cat and check access | Multipart field: `image`; returns the matching reference image on success |

For example, after logging in with a cookie-aware client, upload a reference image with:

```bash
curl -k -b cookies.txt -F image=@cat.jpg -F id_resource=CAT_ID https://localhost:7770/photoresource
```

The `-k` option is for a local certificate that the client does not trust.

## Tests

```bash
npm test
```
