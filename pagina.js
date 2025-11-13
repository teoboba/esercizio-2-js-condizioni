/*let temperatura = 4;

if(temperatura >= 0 && temperatura < 20){
    console.log("non ci sono piu’ le mezze stagioni");
    
}

else if(temperatura >=30){
    console.log("lu mare, lu sole, lu ientu");
    
}

else if(temperatura < 30 && temperatura >= 20){
    console.log("mi dia una peroni sudata");
    
}

else if(temperatura < 0 && temperatura >= -10)
    console.log("non e’ tanto il freddo quanto l’umidità");
    


else if(temperatura < -10){
    console.log("copriti…ancora ti raffreddi");
    
}

else{console.log("temperatura non classificabile")
};
*/


let temperatura = -11;
switch (true){

case (temperatura >= 0 && temperatura < 20):
console.log("non ci sono piu’ le mezze stagioni");
break;

case(temperatura >= 30):
    console.log("lu mare, lu sole, lu ientu");
    break;

    case(temperatura < 30 && temperatura >= 20):
    console.log("mi dia una peroni sudata");
    break;

    case(temperatura < 0 && temperatura >= -10):
        console.log("non e’ tanto il freddo quanto l’umidità");
        break;

        case(temperatura < -10):
        console.log("copriti…ancora ti raffreddi");
        break;

        default: console.log("temperatura inclassificabile");
        
        
        
    
    





}

