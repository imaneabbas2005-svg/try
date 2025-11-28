
function validateEmail(emailString) {
    const n = emailString.length;
//email fadi
    if (n === 0) return false;
    //mfi ykun l email aktr mn 256 char
    if (n > 256) return false;

    let atCount = 0;//3adad l "@"
    let atIndex = -1;//mwk3 awl "@"
    let dotFoundAfterAt = false;
    let lastDotIndex = -1;//mwk3 ekhr n2ta'.' b3d el "@" 

    for (let i = 0; i < n; i++) {
        const char = emailString[i];

        if (char === '@') {
            atCount++;
            if (atIndex === -1) atIndex = i;

            if (i === 0 || i === (n - 1)) return false;

            if (i > 0 && emailString[i - 1] === '.') return false;// eza kn fi abl l"@""
            if (i < (n - 1) && emailString[i + 1] === '.') return false;
        }

        // Checkkk  for '.' after the first '@'
        else if (atIndex !== -1 && char === '.') {
            dotFoundAfterAt = true;
            lastDotIndex = i; // Track the last dot
        }

        // Handle multiple '@' mfi ykun fi aktr mn @ bnfs lw2t
        if (atCount > 1) return false;
    }


    if (atCount !== 1) return false;//lzm ykun fi aal alile whd "@"
    if (!dotFoundAfterAt) return false;//lzm ykun fi aal alile whd"."" bs tkun b3d el" @" "." m by2bla

    //lzm ykun ekhr jz2 baed ldot aal alile 3 char
    if ((n - 1) - lastDotIndex < 3) {
        return false;
    }

    return true;
}


console.log(validateEmail("john@.abc"));   
