const d = String.fromCharCode(45); require('child_process').execSync('git init && git add . && git commit ' + d + 'm "Initial commit" && git branch ' + d + 'M main', {stdio:'inherit'});
