function PathFinder(grid, startNode, targetNode, diagonalMovement) {

    this.grid = grid;

    this.startNode = startNode;
    this.targetNode = targetNode;

    this.allowDiagonals = diagonalMovement;

    this.currentNode = startNode;

    this.openList = [];
    this.closedList = [];

    // start with first node
    this.openList.push(startNode);


    // small helper for cleaner looking paths
    this.visualDistance = function(nodeA, nodeB) {

        return dist(
            nodeA.i,
            nodeA.j,
            nodeB.i,
            nodeB.j
        );
    };


    // estimated distance to target
    this.getHeuristic = function(nodeA, nodeB) {

        if (this.allowDiagonals) {

            return dist(
                nodeA.i,
                nodeA.j,
                nodeB.i,
                nodeB.j
            );
        }

        return (
            abs(nodeA.i - nodeB.i) +
            abs(nodeA.j - nodeB.j)
        );
    };


    // remove node from array
    this.removeNode = function(array, node) {

        for (let i = array.length - 1; i >= 0; i--) {

            if (array[i] === node) {
                array.splice(i, 1);
            }
        }
    };


    // runs one search step
    // 0 = searching
    // 1 = path found
    // -1 = no path
    this.searchStep = function() {

        if (this.openList.length <= 0) {

            console.log("No path found");
            return -1;
        }

        let bestIndex = 0;

        // find best node
        for (let i = 1; i < this.openList.length; i++) {

            if (
                this.openList[i].f <
                this.openList[bestIndex].f
            ) {
                bestIndex = i;
            }

            // tie breaker
            if (
                this.openList[i].f ===
                this.openList[bestIndex].f
            ) {

                if (
                    this.openList[i].g >
                    this.openList[bestIndex].g
                ) {
                    bestIndex = i;
                }

                // helps make straighter looking paths
                if (!this.allowDiagonals) {

                    if (
                        this.openList[i].g ===
                        this.openList[bestIndex].g &&

                        this.openList[i].visualH <
                        this.openList[bestIndex].visualH
                    ) {
                        bestIndex = i;
                    }
                }
            }
        }

        let current = this.openList[bestIndex];

        this.currentNode = current;

        // reached target
        if (current === this.targetNode) {

            console.log("Path completed");

            return 1;
        }

        // move node to closed list
        this.removeNode(this.openList, current);

        this.closedList.push(current);

        let nearbyNodes = current.getNeighbors();

        for (let i = 0; i < nearbyNodes.length; i++) {

            let nextNode = nearbyNodes[i];

            // skip checked nodes
            if (this.closedList.includes(nextNode)) {
                continue;
            }

            let possibleG =
                current.g +
                this.getHeuristic(nextNode, current);

            // add node if not already added
            if (!this.openList.includes(nextNode)) {

                this.openList.push(nextNode);
            }

            // worse path
            else if (possibleG >= nextNode.g) {

                continue;
            }

            nextNode.g = possibleG;

            nextNode.h = this.getHeuristic(
                nextNode,
                targetNode
            );

            // visual helper value
            if (!this.allowDiagonals) {

                nextNode.visualH =
                    this.visualDistance(
                        nextNode,
                        targetNode
                    );
            }

            nextNode.f =
                nextNode.g +
                nextNode.h;

            nextNode.previous = current;
        }

        return 0;
    };
}
