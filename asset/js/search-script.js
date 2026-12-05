fetch("https://whatoplay.p.rapidapi.com/search?game=Dota", {
	"method": "GET",
	"headers": {
		"x-rapidapi-key": "6163485b7bmsh9693ebb0587cf03p1d5ee0jsn4d2061252a39",
		"x-rapidapi-host": "whatoplay.p.rapidapi.com"
	}
})
.then(response => {
	console.log(response);
})
.catch(err => {
	console.error(err);
});