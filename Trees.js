class TreeNode {
    constructor(val, children = []) {
        this.val = val;
        this.children = children;
    }
}

class Tree {
    constructor(root = null) {
        this.root = root;
    }

    sumValues() {
        if (!this.root) return 0;

        let sum = 0;
        const stack = [this.root];

        while (stack.length) {
            const node = stack.pop();
            sum += node.val;

            for (const child of node.children) {
                stack.push(child);
            }
        }

        return sum;
    }

    countEvens() {
        if (!this.root) return 0;

        let count = 0;
        const stack = [this.root];

        while (stack.length) {
            const node = stack.pop();
            if (node.val % 2 === 0) count += 1;

            for (const child of node.children) {
                stack.push(child);
            }
        }

        return count;
    }

    numGreater(x) {
        if (!this.root) return 0;

        let count = 0;
        const stack = [this.root];

        while (stack.length) {
            const node = stack.pop();
            if (node.val > x) count += 1;

            for (const child of node.children) {
                stack.push(child);
            }
        }

        return count;
    }
}

class BinaryTreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

class BinaryTree {
    constructor(root = null) {
        this.root = root;
    }

    minDepth() {
        if (!this.root) return 0;

        const queue = [{ node: this.root, depth: 1 }];

        while (queue.length) {
            const { node, depth } = queue.shift();

            if (!node.left && !node.right) return depth;

            if (node.left) queue.push({ node: node.left, depth: depth + 1 });
            if (node.right) queue.push({ node: node.right, depth: depth + 1 });
        }

        return 0;
    }

    maxDepth() {
        if (!this.root) return 0;

        let max = 0;
        const stack = [{ node: this.root, depth: 1 }];

        while (stack.length) {
            const { node, depth } = stack.pop();
            if (depth > max) max = depth;

            if (node.left) stack.push({ node: node.left, depth: depth + 1 });
            if (node.right) stack.push({ node: node.right, depth: depth + 1 });
        }

        return max;
    }

    maxSum() {
        if (!this.root) return 0;

        let best = -Infinity;

        function maxGain(node) {
            if (!node) return 0;

            const leftGain = Math.max(0, maxGain(node.left));
            const rightGain = Math.max(0, maxGain(node.right));

            const pathThroughNode = node.val + leftGain + rightGain;
            if (pathThroughNode > best) best = pathThroughNode;

            return node.val + Math.max(leftGain, rightGain);
        }

        maxGain(this.root);
        return best;
    }

    nextLarger(x) {
        if (!this.root) return null;

        let candidate = null;
        const queue = [this.root];

        while (queue.length) {
            const node = queue.shift();

            if (node.val > x && (candidate === null || node.val < candidate)) {
                candidate = node.val;
            }

            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }

        return candidate;
    }

    areCousins(node1, node2) {
        if (!this.root || !node1 || !node2) return false;
        if (node1 === node2) return false;

        const queue = [{ node: this.root, parent: null, depth: 0 }];
        let info1 = null;
        let info2 = null;

        while (queue.length && (!info1 || !info2)) {
            const { node, parent, depth } = queue.shift();

            if (node === node1) info1 = { parent, depth };
            if (node === node2) info2 = { parent, depth };

            if (node.left) queue.push({ node: node.left, parent: node, depth: depth + 1 });
            if (node.right) queue.push({ node: node.right, parent: node, depth: depth + 1 });
        }

        if (!info1 || !info2) return false;
        return info1.depth === info2.depth && info1.parent !== info2.parent;
    }

    lowestCommonAncestor(p, q) {
        function helper(node) {
            if (!node) return null;
            if (node === p || node === q) return node;

            const left = helper(node.left);
            const right = helper(node.right);

            if (left && right) return node;
            return left || right;
        }

        return helper(this.root);
    }

    static serialize(tree) {
        const root = tree ? tree.root : null;
        if (!root) return `[]`;

        const out = [];
        const queue = [root];

        while (queue.length) {
            const node = queue.shift();

            if (node === null) {
                out.push(null);
            } else {
                out.push(node.val);
                queue.push(node.left);
                queue.push(node.right);
            }
        }

        while (out.length && out[out.length - 1] === null) out.pop();

        return JSON.stringify(out);
    }

    static deserialize(serialized) {
        const arr = JSON.parse(serialized);
        if (!arr.length) return new BinaryTree(null);

        const root = new BinaryTreeNode(arr[0]);
        const queue = [root];
        let i = 1;

        while (queue.length && i < arr.length) {
            const node = queue.shift();

            const leftVal = arr[i];
            i += 1;
            if (leftVal !== null && leftVal !== undefined) {
                node.left = new BinaryTreeNode(leftVal);
                queue.push(node.left);
            }

            if (i >= arr.length) break;

            const rightVal = arr[i];
            i += 1;
            if (rightVal !== null && rightVal !== undefined) {
                node.right = new BinaryTreeNode(rightVal);
                queue.push(node.right);
            }
        }

        return new BinaryTree(root);
    }
}

/* Optional DOM helpers, only usable in a browser */

function getElementByIdCustom(id) {
    let found = null;

    function walk(nodes) {
        for (const el of nodes) {
            if (el.id === id) {
                found = el;
                return;
            }
            if (el.children && el.children.length) walk(el.children);
            if (found) return;
        }
    }

    walk(document.body.children);
    return found;
}

function getElementsByTagNameCustom(tagName) {
    const target = String(tagName).toLowerCase();
    const results = [];

    function walk(nodes) {
        for (const el of nodes) {
            if (el.tagName && el.tagName.toLowerCase() === target) results.push(el);
            if (el.children && el.children.length) walk(el.children);
        }
    }

    walk(document.body.children);
    return results;
}

function getElementsByClassNameCustom(className) {
    const target = String(className);
    const results = [];

    function walk(nodes) {
        for (const el of nodes) {
            if (el.classList && el.classList.contains(target)) results.push(el);
            if (el.children && el.children.length) walk(el.children);
        }
    }

    walk(document.body.children);
    return results;
}

module.exports = {
    Tree,
    TreeNode,
    BinaryTree,
    BinaryTreeNode,
    getElementByIdCustom,
    getElementsByTagNameCustom,
    getElementsByClassNameCustom
};
