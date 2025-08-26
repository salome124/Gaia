document.getElementById('projectForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const stage = document.getElementById('stage').value;
    const activity = document.getElementById('activity').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    if (!stage || !activity || !startDate || !endDate) {
        alert('Por favor, completa todos los campos.');
        return;
    }

    const tableBody = document.querySelector('#activitiesTable tbody');
    const newRow = document.createElement('tr');

    newRow.innerHTML = `
        <td>${stage}</td>
        <td>${activity}</td>
        <td>${startDate}</td>
        <td>${endDate}</td>
    `;

    tableBody.appendChild(newRow);
    document.getElementById('projectForm').reset();
});

// Exportar a CSV
document.getElementById('exportCSV').addEventListener('click', function () {
    const rows = Array.from(document.querySelectorAll('table tr'));
    const csv = rows.map(row => {
        return Array.from(row.children).map(cell => `"${cell.innerText}"`).join(',');
    }).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'actividades.csv';
    link.click();
});

// Importar CSV
document.getElementById('importCSV').addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (event) {
        const lines = event.target.result.split('\n').filter(Boolean);
        const tableBody = document.querySelector('#activitiesTable tbody');
        tableBody.innerHTML = '';

        for (let i = 1; i < lines.length; i++) {
            const [stage, activity, startDate, endDate] = lines[i].split(',').map(x => x.replace(/"/g, ''));
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${stage}</td>
                <td>${activity}</td>
                <td>${startDate}</td>
                <td>${endDate}</td>
            `;
            tableBody.appendChild(row);
        }
    };
    reader.readAsText(file);
});
