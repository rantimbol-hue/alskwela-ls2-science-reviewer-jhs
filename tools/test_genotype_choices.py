"""Run with Python and Node.js to exercise both extension checks without editing any bank."""
from pathlib import Path
import json
import runpy
import subprocess

root = Path(__file__).resolve().parents[1]
validator = runpy.run_path(str(root / 'tools/validate_bank.py'))
sample = next(q for q in validator['base'] if q['item_id'] == 'LS2-JHS-058')
item = dict(sample, set='D', genotype_gene='T')
cases = [
    (item, True),
    (dict(item, A='tT', correct_text='tT'), True),
    (dict(item, D='Tt'), False),
    (dict(item, D=' tT '), False),
    (dict(item, B='GG'), False),
    (dict(item, genotype_gene=''), False),
    (dict(sample, set='D'), False),
    (dict(sample, set='D', B='Example', C=' example '), False),
]
for row, expected in cases:
    try:
        keys = validator['option_keys'](row)
        valid = all(keys) and len(set(keys)) == 4
    except AssertionError:
        valid = False
    assert valid == expected, row

# Replace the UI startup call in memory and invoke the browser's entry validator.
subprocess.run(['node', '-e', """
const fs = require('node:fs'), assert = require('node:assert/strict');
const loader = fs.readFileSync('bank/expansion-loader.js','utf8');
const validate = new Function('DATA', loader.replace('(function(){','return (function(){').replace('init();','return validateEntry;'))({items:[]});
for(const [item, expected] of JSON.parse(fs.readFileSync(0,'utf8'))){
  const check = () => validate(item,'D',new Set());
  if(expected) check();
  else assert.throws(check);
}
"""], input=json.dumps(cases), text=True, cwd=root, check=True)
print('PASS: Python and browser import checks agree on all genotype cases')
