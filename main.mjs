import{readFileSync as r}from'fs';process.stdout.write(r(process.argv[2],'utf8').replace(/[a-z]/gi,c=>c<'a'?c.toLowerCase():c.toUpperCase()).replace(/\n*$/,'\n'))
