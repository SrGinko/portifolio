import axios from "axios";

const apiUrl = process.env.API_URL;
const apiKey = process.env.API_KEY;

if (!apiUrl) {
	throw new Error("API_URL não definida. Configure o arquivo .env.local.");
}

if (!apiKey) {
	throw new Error("API_KEY não definida. Configure o arquivo .env.local.");
}

const api = axios.create({
	baseURL: apiUrl,
    headers: {
        apikey: apiKey,
    }
});

export default api;