const express = require('express');
const cors = require('cors');
const path = require('path'); // Nova biblioteca nativa do Node
const app = express();

app.use(cors());
app.use(express.json());

// Diz ao Node para servir os arquivos estáticos (como o seu index.html) da pasta atual
app.use(express.static(__dirname)); 

// A nossa rota da API continua igualzinha
app.post('/api/conteudo', async (req, res) => {
    const { url, user, pass, action, series_id } = req.body; 
    
    try {
        let apiUrl = `${url}/player_api.php?username=${user}&password=${pass}&action=${action}`;
        if (series_id) apiUrl += `&series_id=${series_id}`;
        
        const response = await fetch(apiUrl);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Erro ao conectar com o servidor IPTV.' });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`App rodando em http://localhost:${PORT}`));