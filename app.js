document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('file-input');
    const processBtn = document.getElementById('process-btn');
    const resultsArea = document.getElementById('results-area');
    const fileList = document.getElementById('file-list');
    const countBadge = document.getElementById('count-badge');
    const patternInput = document.getElementById('pattern-input');

    let processingFiles = [];

    // Drag and Drop Effects
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.add('drag-over'), false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, () => dropZone.classList.remove('drag-over'), false);
    });

    // File Selection
    dropZone.addEventListener('drop', handleDrop, false);
    dropZone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => handleFiles(e.target.files));

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }

    function handleFiles(files) {
        processingFiles = [...files]; // Store roughly for "mock" processing
        
        // Visual feedback
        dropZone.querySelector('h3').textContent = `${files.length} file(s) selected`;
        dropZone.querySelector('p').textContent = 'Click Process to rename';
        dropZone.style.borderColor = 'var(--primary-color)';
    }

    // Process & Rename Simulation
    processBtn.addEventListener('click', () => {
        if (processingFiles.length === 0) {
            alert('Please select files first!');
            return;
        }

        const pattern = patternInput.value;
        renderResults(pattern);
    });

    function renderResults(pattern) {
        resultsArea.hidden = false;
        fileList.innerHTML = '';
        
        const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        
        processingFiles.forEach((file, index) => {
            const ext = file.name.split('.').pop();
            // Mock logic to generate a new name based on pattern
            // Replacing placeholders with dummy or real data
            let newName = pattern
                .replace('{Date}', dateStr)
                .replace('{Campaign}', 'Summer_Sale')
                .replace('{Size}', '1080x1080');
            
            // Add index if multiple files to avoid collision
            newName = `${newName}_${index + 1}.${ext}`;

            const li = document.createElement('li');
            li.className = 'file-item';
            li.innerHTML = `
                <span class="file-name">${file.name}</span>
                <span class="file-arrow">→</span>
                <span class="file-new-name">${newName}</span>
            `;
            fileList.appendChild(li);
        });

        countBadge.textContent = `${processingFiles.length} files`;
        
        // Scroll to results
        resultsArea.scrollIntoView({ behavior: 'smooth' });
    }
});
