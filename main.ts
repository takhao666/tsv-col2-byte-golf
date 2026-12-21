import f from'fs'
let n=f.readdirSync('/input')[0],a=(f.readFileSync('/input/'+n)+'').split`\n`,k=s=>s.split`\t`[1].replace(/\d+/g,d=>d.padStart(99,0))
a.pop()
f.writeFileSync('/output/'+n.slice(0,-2)+'out',a.sort((x,y)=>(x=k(x))<(y=k(y))?-1:x>y).join`\n`+'\n')
