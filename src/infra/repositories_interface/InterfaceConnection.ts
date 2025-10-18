export default interface InterfaceConnection {
    startConnection(url: string) : any;
    endConnection() : any;
    checkConnection(): Boolean;
}