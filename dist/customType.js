// this means if anything is passed to this function and the function returns true that means it must be an chaiOrder 
// So you could access its props like type and sugar .....
function isChaiOrder(obj) {
    return (typeof obj === "object"
        && typeof obj.type === "string"
        && typeof obj.sugar === "string"
        && obj !== null);
}
export {};
//# sourceMappingURL=customType.js.map