fetch("https://whatoplay.p.rapidapi.com/search?game=Dota", {
	"method": "GET",
	"headers": {
		"x-rapidapi-key": window.APP_CONFIG.rapidapiKey,
		"x-rapidapi-host": "whatoplay.p.rapidapi.com"
	}
})
.then(response => {
	console.log(response);
})
.catch(err => {
	console.error(err);
});