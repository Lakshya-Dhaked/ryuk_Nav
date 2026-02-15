export interface Node {
  id: string;
  x: number;
  y: number;
  name: string;
}

export interface Edge {
  from: string;
  to: string;
  distance: number;
}

export interface GraphData {
  nodes: Node[];
  edges: Edge[];
}

export class Graph {
  nodes: Map<string, Node>;
  adjacencyList: Map<string, { node: string; weight: number }[]>;

  constructor() {
    this.nodes = new Map();
    this.adjacencyList = new Map();
  }

  addNode(node: Node) {
    this.nodes.set(node.id, node);
    if (!this.adjacencyList.has(node.id)) {
      this.adjacencyList.set(node.id, []);
    }
  }

  addEdge(from: string, to: string, weight: number) {
    this.adjacencyList.get(from)?.push({ node: to, weight });
    this.adjacencyList.get(to)?.push({ node: from, weight }); // Undirected graph for walking
  }

  // Dijkstra's Algorithm
  findShortestPath(startId: string, endId: string): string[] | null {
    const distances = new Map<string, number>();
    const previous = new Map<string, string | null>();
    const unvisited = new Set<string>();

    for (const nodeId of this.nodes.keys()) {
      distances.set(nodeId, Infinity);
      previous.set(nodeId, null);
      unvisited.add(nodeId);
    }

    distances.set(startId, 0);

    while (unvisited.size > 0) {
      // Find node with smallest distance
      let currentNode: string | null = null;
      let minDistance = Infinity;

      for (const nodeId of unvisited) {
        if (distances.get(nodeId)! < minDistance) {
          minDistance = distances.get(nodeId)!;
          currentNode = nodeId;
        }
      }

      if (currentNode === null || distances.get(currentNode) === Infinity) {
        break; // No path exists
      }

      if (currentNode === endId) {
        // Path found, reconstruct it
        const path: string[] = [];
        let temp: string | null = endId;
        while (temp) {
          path.unshift(temp);
          temp = previous.get(temp) || null;
        }
        return path;
      }

      unvisited.delete(currentNode);

      const neighbors = this.adjacencyList.get(currentNode) || [];
      for (const neighbor of neighbors) {
        if (!unvisited.has(neighbor.node)) continue;

        const newDist = distances.get(currentNode)! + neighbor.weight;
        if (newDist < distances.get(neighbor.node)!) {
          distances.set(neighbor.node, newDist);
          previous.set(neighbor.node, currentNode);
        }
      }
    }

    return null; // Path not found
  }
}
