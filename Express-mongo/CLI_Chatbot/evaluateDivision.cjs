const prompt = require('prompt-sync')();

const count = Number(prompt("How many values are we working with (must be even): "));

let equations = [];
let values = [];
let valuesArr = [];

// Step 1: collect equations as pairs
for (let i = 0; i < count; i++) {
    let a = prompt(`Enter variable A for equation ${i}: `);
    let b = prompt(`Enter variable B for equation ${i}: `);
    let val = Number(prompt(`Enter value for ${a} / ${b}: `));

    equations.push([a, b]);
    values.push(val);
}

// Step 2: Build graph
let graph = {};

function addEdge(a, b, val) {
    if (!graph[a]) graph[a] = [];
    if (!graph[b]) graph[b] = [];
    graph[a].push([b, val]);
    graph[b].push([a, 1 / val]);
}

for (let i = 0; i < equations.length; i++) {
    let [a, b] = equations[i];
    let val = values[i];
    addEdge(a, b, val);
}

// Step 3: Answer queries
const qCount = Number(prompt("How many queries do you want to ask? "));
let queries = [];

for (let i = 0; i < qCount; i++) {
    let c = prompt(`Enter query numerator (C${i}): `);
    let d = prompt(`Enter query denominator (D${i}): `);
    queries.push([c, d]);
}

function dfs(start, end, visited) {
    if (!(start in graph) || !(end in graph)) return -1.0;
    if (start === end) return 1.0;

    visited.add(start);

    for (let [neighbor, val] of graph[start]) {
        if (!visited.has(neighbor)) {
            let result = dfs(neighbor, end, visited);
            if (result !== -1.0) {
                return val * result;
            }
        }
    }
    return -1.0;
}

// Step 4: Evaluate queries
let results = [];
for (let [c, d] of queries) {
    results.push(dfs(c, d, new Set()));
}

console.log("Results:", results);
