const fs=require('fs');
e=process.env
i=e.MAKEFUN_INPUT_DIR||'/input'
o=e.MAKEFUN_OUTPUT_DIR||'/output'
s=(''+fs.readFileSync(i+'/'+(n=fs.readdirSync(i)[0]))).replace(/^.*\n|(\w)\1*/g,(m,c)=>c?m.length+c:'')
fs.writeFileSync(o+'/'+n.slice(0,-2)+'out',s)
