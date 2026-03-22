const images = [
  { path: '../images/encouraging/bird_en.svg', animation: 'smoothSwing' },
  { path: '../images/encouraging/giraffe_en.svg', animation: 'neckNod' },
  { path: '../images/encouraging/beaver_en.svg', animation: 'animalJump' },
  { path: '../images/encouraging/zebra_en.svg', animation: 'neckNod' },
  { path: '../images/encouraging/monkey_en.svg', animation: 'smoothSwing' },
  { path: '../images/encouraging/elephant_en.svg', animation: 'animalJump' },
  { path: '../images/encouraging/peacock_en.svg', animation: 'smoothSwing' },
  { path: '../images/encouraging/turtle_en.svg', animation: 'animalJump' }
];

let index = 1;
let current = 0;

const img1 = document.getElementById('img1');
const img2 = document.getElementById('img2');

function showNextImage() {
  const next = images[index];
  const currentImg = current === 0 ? img1 : img2;
  const nextImg = current === 0 ? img2 : img1;


  currentImg.classList.remove('smoothSwing', 'animalJump', 'neckNod');
  nextImg.classList.remove('smoothSwing', 'animalJump', 'neckNod');


  nextImg.src = next.path;


  nextImg.onload = () => {

    nextImg.classList.add(next.animation);

    //  crossfade
    currentImg.classList.remove('visible');
    nextImg.classList.add('visible');

    // change the indexes
    current = 1 - current;
    index = (index + 1) % images.length;
  };
}

// change image for 10 minites
showNextImage();
setInterval(showNextImage, 10000);

   function enc_out()
    {
      const currentUser = undefined;
      window.location.href = "../index.html";
    }


    function enc_jungle(){
      window.location.href="tasks.html"
    }

