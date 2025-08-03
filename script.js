// // const req = new XMLHttpRequest();
// // let data;


// // req.onload = function() {
// //     data = JSON.parse(this.responseText);
// //     console.log(data);
// // };

// // req.onerror = function() {
// //     console.log('error', this);
// // };

// // req.open('GET', 'https://swapi.info/api/people/1');
// // req.send();

// fetch('https://swapi.info/api/people/1')
//     .then((response) => {
//         if (!response.ok) {
//             throw Error('Network response was not ok ' + response.statusText);
//         }
//         return response.json();
//     })

//     .then((data) => {
//         console.log('json1', data);
//         return fetch('https://swapi.info/api/people/1')
//     })

//       .then((response) => {
//         console.log('reques 2')
//          if (!response.ok) {
//             throw Error('Network response was not ok ' + response.statusText);
//         }
//         return response.json();
//     })

//     .then((data) => {
//         console.log(data);
        
//     })
    

//     .catch((error) => {
//         console.error('There has been a problem with your fetch operation:', error);
//     })


// const loadPeaple = async () => {

//     try { 
//     const res = await fetch('https://swapi.info/api/peoplejkk/1');
//     const data = await res.json();
//     console.log(data);
//     const res2 = await fetch('https://swapi.info/api/people/2');
//     const data2 = await res2.json();
//     console.log(data2);
// }
//     catch (err) {
//         console.log('error', err);
        
//     }
  
// }

// loadPeaple();

// axios
//     .get('https://swapi.info/api/people/1345')
//     .then((res) => {
//          console.log(res.data);
//     })
//     .catch((err) => {
//          console.log(err);
//          alert(err.message);s
//     })

// contoh menggunakan async await

// const getPeople = async (id) => {
//     try {
//         const res = await axios.get(`https://swapi.info/api/people/${id}`);
//         console.log(res.data);
//     }
//     catch (err) {
//         console.log(err);
//         console.log(err.message);
//         console.log(err.response.status);
//         console.log(err.response.data);    
//     }
// };

// const jokes = document.getElementById('jokes');
// const button = document.querySelector('button'); // pastikan sesuai dengan HTML-mu

// const addJokes = async () => {
//     const jokesText = await getJokes();
//     const newLi = document.createElement('li');
//     newLi.append(jokesText);
//     jokes.append(newLi);
// }

// const getJokes = async () => {
//     try {
//         const config = {
//             headers: {
//                 accept: 'application/json',
//             },
//         };
//         const res = await axios.get('https://icanhazdadjoke.com/', config);
//         return res.data.joke;
//     } catch (err) {
//         return 'No joke available at the moment, please try again later.';
//     }
// }

// button.addEventListener('click', addJokes);


const form = document.getElementById('search-form');


form.addEventListener('submit', async (e) => {
    e.preventDefault();

    document.querySelectorAll('img').forEach(img => img.remove()); // Hapus gambar sebelumnya  
    const keyword = form.elements.query.value;
    const config = {
            params: {
                q: keyword
            },
        }
        const res = await axios.get('https://api.tvmaze.com/search/shows', config);
        getImage(res.data);
        form.elements.query.value = '';
        
    });


    const getImage = (show) => {
        for (let result of show) {
            if (result.show.image) {
                const img = document.createElement('img');
                img.src = result.show.image.medium;
                document.body.append(img);
            }
        }
    }