//kl node 3nda value w shi bidlni aali b3da l2na linked list
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}
//hl2 aam aarf linked list 3nda method ltzid node
class LinkedList {
    constructor() {
        this.head = null;
    }

    addNode(value) {
        const newNode = new Node(value);
        //eza kn fadye bht lnode bl head y3ni bl awal
        if (!this.head) {
            this.head = newNode;
            return;
        }
        //eza m knt fadye bdl beemol next la 2usal l ekhr whd w bzidu bl ekhr

        let current = this.head;
        while (current.next) {
            current = current.next;
        }
        current.next = newNode;
    }

    // btshil kl lnodes li hne akbr mn x
    removeNodes(x) {
        //eza knt 2imt lhead akbr mn x bht l head lr2m li baadu
        while (this.head && this.head.value > x) {
            this.head = this.head.next;
        }
//b3d m wslna lhead asghr mn x 
        let current = this.head;
//eza kn baed lhead fi r2m w hl r2m akbr mn x bhtu lnext huwe li baedu 
        while (current && current.next) {
            if (current.next.value > x) {
                
                current.next = current.next.next;
            } else {
                //  Move forward.
                current = current.next;
            }
        }
    }
    //he bts3dni etb3 list

    printList() {
        let output = [];
        let current = this.head;
        while (current) {
            output.push(current.value);
            current = current.next;
        }
        console.log(output.join(" -> "));
    }
}

const list = new LinkedList();

const values = [10, 5, 12, 7, 3, 9, 10];
values.forEach(v => list.addNode(v));

console.log("Input:");
list.printList();

console.log("\nRemoving nodes > 7...");
list.removeNodes(7);

console.log("Output:");
list.printList();