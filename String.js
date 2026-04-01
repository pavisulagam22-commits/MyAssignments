let variable="Testleaf"
let count= 0
for(let i=0;i<variable.length-1;i++)
{
    if(variable.charAt(i)=='e')
    {
        count++;
    }
}
console.log("count of e:"+count)
