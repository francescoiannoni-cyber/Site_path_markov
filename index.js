// Carica la libreria vis.js e dscc (tramite script tag nell'HTML o bundle)
const dscc = require('@google/dscc');
const vis = require('vis-network');

function drawViz(data) {
  const container = document.getElementById('viz-container');
  const rows = data.tables.DEFAULT;

  let nodes = new Set();
  let edges = [];

  rows.forEach(row => {
    nodes.add(row.source[0]);
    nodes.add(row.target[0]);
    edges.push({
      from: row.source[0],
      to: row.target[0],
      value: row.probability[0], // Spessore arco
      label: row.probability[0].toFixed(2)
    });
  });

  const formattedNodes = Array.from(nodes).map(id => ({ id: id, label: id }));
  
  const graphData = { nodes: formattedNodes, edges: edges };
  const options = {
    physics: { enabled: true, repulsion: { nodeDistance: 200 } },
    edges: { arrows: { to: { enabled: true } } }
  };

  new vis.Network(container, graphData, options);
}

dscc.subscribeToData(drawViz, { transform: dscc.tableTransform });