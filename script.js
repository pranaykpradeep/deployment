document.addEventListener('DOMContentLoaded', () => {
    const deployBtn = document.getElementById('deployBtn');
    const deploymentOverlay = document.getElementById('deploymentOverlay');
    const terminalBody = document.getElementById('terminalBody');
    const progressBar = document.getElementById('progressBar');
    const statusText = document.getElementById('statusText');
    const successSplash = document.getElementById('successSplash');
    const finalUrlLink = document.getElementById('finalUrlLink');
    const countdownEl = document.getElementById('countdown');
    const logTargetDomain = document.getElementById('logTargetDomain');

    // Synthetic logs simulating a build process
    const buildSteps = [
        { msg: "Retrieving repository: tinkerers-lab/portfolio-v3...", time: 600, progress: 5, type: "info" },
        { msg: "Loaded commit (8f2a9c1): 'update hero section layout'", time: 400, progress: 10, type: "info" },
        { msg: "Initializing build environment...", time: 800, progress: 15, type: "cmd" },
        { msg: "Resolving Node.js version 18.17.0", time: 500, progress: 20, type: "info" },
        { msg: "Installing dependencies via npm ci...", time: 1500, progress: 35, type: "cmd" },
        { msg: "added 245 packages, and audited 246 packages in 1s", time: 400, progress: 40, type: "info" },
        { msg: "Found 0 vulnerabilities", time: 200, progress: 45, type: "success" },
        { msg: "Executing build command 'npm run build'...", time: 1200, progress: 50, type: "cmd" },
        { msg: "Creating an optimized production build...", time: 1800, progress: 65, type: "warn" },
        { msg: "Compiled successfully.", time: 500, progress: 75, type: "success" },
        { msg: "File sizes after gzip:", time: 200, progress: 78, type: "info" },
        { msg: "  45.2 kB  build/static/js/main.js", time: 150, progress: 80, type: "info" },
        { msg: "  1.2 kB   build/static/css/main.css", time: 150, progress: 82, type: "info" },
        { msg: "Assigning domains...", time: 800, progress: 90, type: "cmd" },
        { msg: "Uploading build artifacts...", time: 1000, progress: 95, type: "info" },
        { msg: "Deployment finalized successfully!", time: 500, progress: 100, type: "success" }
    ];

    deployBtn.addEventListener('click', async () => {
        // Reset state
        terminalBody.innerHTML = '';
        progressBar.style.width = '0%';
        successSplash.classList.add('hidden');
        
        // Set target domain
        const targetDomain = 'tl.gecidukki.ac.in';
        const fullUrl = `https://${targetDomain}`;
        
        logTargetDomain.textContent = targetDomain;
        finalUrlLink.textContent = fullUrl;
        finalUrlLink.href = fullUrl;

        // Show overlay
        deploymentOverlay.classList.remove('hidden');

        // Start build simulation
        for (let i = 0; i < buildSteps.length; i++) {
            const step = buildSteps[i];
            
            // Wait for simulated time
            await sleep(step.time);
            
            // Add log line
            appendLog(step.msg, step.type);
            
            // Update progress
            progressBar.style.width = `${step.progress}%`;
            
            // Update status text
            if (i === buildSteps.length - 1) {
                statusText.textContent = "Done.";
            } else {
                statusText.textContent = step.msg;
            }
        }

        // Wait a moment after 100% before showing success splash
        await sleep(1000);
        
        // Show success splash
        successSplash.classList.remove('hidden');

        // Start countdown to redirect
        let secondsLeft = 3;
        countdownEl.textContent = secondsLeft;
        
        const countdownInterval = setInterval(() => {
            secondsLeft--;
            countdownEl.textContent = secondsLeft;
            
            if (secondsLeft <= 0) {
                clearInterval(countdownInterval);
                // Execute redirection
                window.location.href = fullUrl;
            }
        }, 1000);
    });

    function appendLog(message, type) {
        const line = document.createElement('div');
        line.className = 'log-line';
        
        // Format time
        const now = new Date();
        const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}.${now.getMilliseconds().toString().padStart(3, '0')}`;
        
        // Type specific classes
        let textClass = '';
        if (type === 'cmd') textClass = 'log-cmd';
        if (type === 'success') textClass = 'log-success';
        if (type === 'warn') textClass = 'log-warn';

        line.innerHTML = `<span class="log-time">${timeStr}</span><span class="${textClass}">${message}</span>`;
        
        terminalBody.appendChild(line);
        
        // Auto scroll to bottom
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
});
