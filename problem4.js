
function isValid(str) {
    const stack = [];
    const n = str.length;

    for (let i = 0; i < n; i++) {
        const char = str[i];

        if (char === '(' || char === '{' || char === '[') {
            stack.push(char);
        }
        else if (char === ')' || char === '}' || char === ']') {
            
            //Found a closing bracket but stack is empty 
            if (stack.length === 0) {
                return false;
            }

            // Remove the last opened bracket from the stack
            const lastOpen = stack.pop();

            if (char === ')' && lastOpen !== '(') return false;
            if (char === '}' && lastOpen !== '{') return false;
            if (char === ']' && lastOpen !== '[') return false;
        }
    }

   
    return stack.length === 0;
}




console.log(isValid(""));         