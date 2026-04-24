type chaiOrder = {
    type: string | 'masala',
    sugar: string
}
// this means if anything is passed to this function and the function returns true that means it must be an chaiOrder 
// So you could access its props like type and sugar .....
function isChaiOrder(obj:any):obj is chaiOrder{
    return(
        typeof obj === "object"
        && typeof obj.type === "string"
        && typeof obj.sugar === "string"
        && obj !== null
    )
}