--- media/editor/layout/dagreLayout.ts
+++ media/editor/layout/dagreLayout.ts
@@ -1,6 +1,7 @@
 import dagre from "@dagrejs/dagre";
 import type { Node, Edge } from "@xyflow/react";
 import type { BtNode } from "../../../shared/types";
+import { forceSimulation } from "d3-force";
 import { COMPOSITE_SCHEMAS } from "../../../shared/compositeSchema";
 import type { TypeVarsMap } from "../contexts/TypeVarsContext";
 import { rowsFor } from "../utils/nodeRows";
@@ -20,6 +21,29 @@
 function nextId(): string {
   return `n${nodeCounter++}`;
 }

+function buildLayout(nodes: Node[], edges: Edge[]) {
+  const simulation = forceSimulation(nodes)
+    .force("charge", () => -100)
+    .force("link", () => edges);
+  for (let i = 0; i < 100; ++i) simulation.tick();
+  return nodes;
+}
+
 export const buildLayoutGraph = (nodes: Node[], edges: Edge[]) => {
-  const graph = new dagre.graphlib.Graph()
-    .setGraph({})
-    .setDefaultEdgeLabel(() => ({}));
+  const layoutNodes = buildLayout(nodes, edges);
+  return {
+    nodes: layoutNodes,
+    edges: edges,
+  };
 }
