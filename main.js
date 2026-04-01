const ul = document.querySelector('ul');
const text = "LOADING";

text.split('').forEach((char, index) => {
  let li = document.createElement('li');
  li.setAttribute('data-attr', char);
  li.style.setProperty('--i', index);
  ul.appendChild(li);
});