document.addEventListener('DOMContentLoaded', function() {

    const inputCidade = document.getElementById('city-input');
    const btnBuscar = document.getElementById('search-btn');    


    const blocoResultado = document.getElementById('weather-result');
    const blocoErro = document.getElementById('error-message');


    const nomeCidade = document.getElementById('city-name');
    const horaLocal = document.getElementById('local-time');
    const iconeClima = document.getElementById('weather-icon');
    const temperatura = document.getElementById('temperature');
    const condicao = document.getElementById('condition');
    const sensacaoTermica = document.getElementById('feels-like');
    const umidade = document.getElementById('humidity');
    const vento = document.getElementById('wind-speed');
    const pressao = document.getElementById('pressure');
    const visibilidade = document.getElementById('visibility');
    const indiceUV = document.getElementById('uv-index');

    
    const chaveAPI = '685b432448664b338e4224951251208';

    async function buscarClima(cidade) {
        try {
            const url = `https://api.weatherapi.com/v1/current.json?key=${chaveAPI}&q=${cidade}&aqi=no&lang=pt`;
            const resposta = await fetch(url);

            if (!resposta.ok) {
                throw new Error('Cidade não encontrada.');
            }

            const dados = await resposta.json();
            mostrarClima(dados);

        } catch (erro) {
            mostrarErro(erro.message);
        }
    }


    function mostrarClima(dados) {
        blocoResultado.classList.remove('hidden');
        blocoErro.classList.add('hidden');

        nomeCidade.textContent = `${dados.location.name} - ${dados.location.country}`;
        horaLocal.textContent = `Horário local: ${dados.location.localtime}`;
        iconeClima.src = dados.current.condition.icon;
        iconeClima.alt = dados.current.condition.text;
        temperatura.textContent = `${dados.current.temp_c}°C`;
        condicao.textContent = dados.current.condition.text;
        sensacaoTermica.textContent = `${dados.current.feelslike_c}°C`;
        umidade.textContent = `${dados.current.humidity}%`;
        vento.textContent = `${dados.current.wind_kph} km/h`;
        pressao.textContent = `${dados.current.pressure_mb} hPa`;
        visibilidade.textContent = `${dados.current.vis_km} km`;
        indiceUV.textContent = dados.current.uv;
    }

    
    function mostrarErro(msg) {
        blocoResultado.classList.add('hidden');
        blocoErro.classList.remove('hidden');
        blocoErro.querySelector('p').textContent = msg;
    }

    btnBuscar.addEventListener('click', () => {
        const cidade = inputCidade.value.trim() || 'Arapiraca';
        buscarClima(cidade);
    });


    buscarClima('Arapiraca');
});
