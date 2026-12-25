# GraphSNP

> **GraphSNP v2 is now available: https://scifr.fordelab.com/graphsnp**
>
> v2 is a rewrite of GraphSNP, powered by our new architecture SCIFR ([doi: 10.1093/bioadv/vbag282](https://doi.org/10.1093/bioadv/vbag282)), with the same overall functionality. It adds projects, resumable workspaces and exportable reports.
> GraphSNP v1 (this repository) will become a frozen legacy version on **July 1, 2027**.

GraphSNP: An interactive SNP distance viewer for investigating outbreaks and transmission networks using a graph approach.

# How to use it online

Drag and drop input files at: https://graphsnp.fordelab.com/

# How to use it offline

1. Clone this repository or download the _build_ directory.
2. Serve it using your favorite local static server. For example using `serve` from Node.js
   - Install [Node.js](https://nodejs.org/en/)
   - Install 'serve' via npm. (e.g. `npm install serve -g`)
   - Run `serve` to the _build_ directory. (e.g. `serve -s build`)

# Development use

Requires Node.js 16 (see `environment.yml`).

```
mamba env create -f environment.yml && mamba activate graphsnp_v1
export NODE_OPTIONS=--openssl-legacy-provider
npm ci
npm start          # dev server
npm run build      # production build to build/
```
