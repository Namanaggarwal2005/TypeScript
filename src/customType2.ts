type masalaChai = {
    type:"masala", 
    spice : number
}

type kadakChai = {
    type:"kadak",
    hotness : number
}

type chai = masalaChai | kadakChai;

function order(params : chai){
    switch(params.type){
        case 'kadak':
            console.log("this is a kadak chai")
        case 'masala':
            console.log("this is a masala chai")
    }
}

function brew(order : masalaChai | kadakChai){
    if("spice" in order){
        return "this is a masala chai"
    }else{
        return "this is a kadak chai"
    }
}



