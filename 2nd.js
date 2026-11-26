function fact()
{
    var x=Number(document.getElementById('t1').value)
    var f=1
    for(var i=1;i<=x;i=i+1)
    {
        f=f*i  
    }
    document.getElementById('t2').value="factorial="+f
    document.getElementById('p1').innerHTML="factorial="+f+"<br>" 
}
function prime()
{
    var x=Number(document.getElementById('t1').value)
    var c=0
    for(var i=1;i<=x;i++)
    {
        if(x%i==0)
        {
            c++
        }
    }
    if(c==2)
    {
        document.getElementById('t2').value="prime no="+x
        document.getElementById('p1').innerHTML="prime no="+x+"<br>"
    }
    else{
        document.getElementById('t2').value=" not prime no="+x
        document.getElementById('p1').innerHTML="not prime no="+x+"<br>"
    }
}
function arm()
{
var n=Number(document.getElementById('t1').value)
var c=0
var x=n
var s=0
while(n>0)
{
    c++
    n=Math.floor(n/10)
}
n=x
while(n>0)
{
    var ram=n%10
    var p=Number(Math.pow(ram,c))
    s=s+p
    n=Math.floor(n/10)
}
if (s==x)
{
    document.getElementById('t2').value="armstrong no"+x
}
else
{
    document.getElementById('t2').value="not armstrong no"+x
}
}
function ptn()
{
    
}