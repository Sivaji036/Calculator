let power=document.getElementById("power")
let currentvalue='';
let previousvalue='';
let operation='';

document.addEventListener('click',(e)=>
    {
        if(e.target.tagname==='BUTTON'){

        let value=e.target.textContent;
        
        if (value==='Clear'){
            currentvalue='';
            previousvalue='';
            operation='';
            power.value='';

        }else if(value==='BS'){
            currentvalue=currentvalue.slice(0,-1);
            power.value=currentvalue;
        }else if(['+','-','*','/'].includes(value)){
            previousvalue=currentvalue;
            currentvalue='',
            operation=value;
        } else if(value==='='){
            let result=eval(`${previousvalue} ${operation}${currentvalue}`);
            power.value=result;
            currentvalue=result;
            previousvalue=''
            operation=''
        }
    }   else{
        currentvalue=currentvalue+value;
        power.value=currentvalue
    }
});
