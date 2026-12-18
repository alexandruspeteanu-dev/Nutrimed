import re,subprocess
s=open('/home/claude/work/index.html',encoding='utf-8').read()
js=max(re.findall(r'<script>(.*?)</script>',s,re.S),key=len)
open('/tmp/app.js','w',encoding='utf-8').write(js)
r=subprocess.run(['node','--check','/tmp/app.js'],capture_output=True,text=True)
print('SYNTAX_OK' if r.returncode==0 else r.stderr[:800])
