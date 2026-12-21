import{readdirSync,readFileSync,writeFileSync}from'fs'
let n=readdirSync('/input')[0]
let a=(readFileSync('/input/'+n)+'').split('\n')
a.pop()
let k=(s:string)=>s.split('\t')[1].replace(/\d+/g,d=>d.padStart(99,'0'))
a.sort((x,y)=>k(x)<k(y)?-1:k(x)>k(y)?1:0)
writeFileSync('/output/'+n.slice(0,-2)+'out',a.join('\n')+'\n')
