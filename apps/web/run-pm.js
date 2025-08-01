
const { execSync } = require('child_process');
const path = require('path');

const bmadCorePath = path.resolve(__dirname, 'src', 'bmad-core');
const agentPath = path.join(bmadCorePath, 'agents', 'pm.md');

const command = `node ${agentPath}`;

execSync(command, { stdio: 'inherit' });
