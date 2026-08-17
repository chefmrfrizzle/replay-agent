# Mac setup

## Recommended tools

```bash
xcode-select --install
git --version
node --version
python3 --version
```

Node.js 22+ and Python 3.12+ are recommended for this bundle.

## Public demo

```bash
npm install
npm run quality
npm run dev
```

## Private service

From the private repository:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -e '.[dev]'
pytest
uvicorn replay_core.main:app --reload --port 8080
```

## Git hygiene

- use separate repositories for public and private;
- never move a private `.git` directory into public;
- check `git status` before every commit;
- keep `.env` ignored;
- use GitHub branch protection after the initial scaffold;
- require the public quality workflow before merge.
