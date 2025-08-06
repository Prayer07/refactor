function Card(title, price, features = []) {
  const container = document.createElement('div');
  container.className = 'pricing';

  const titleEl = document.createElement('h2');
  titleEl.className = 'title';
  titleEl.textContent = title;

  const priceEl = document.createElement('p');
  priceEl.className = 'price';
  priceEl.textContent = price;

  const featureList = document.createElement('ul');
  featureList.className = 'features';

  features.forEach(feature => {
    const li = document.createElement('li');
    li.textContent = feature;
    featureList.appendChild(li);
  });

  const button = document.createElement('button');
  button.className = 'btn';
  button.textContent = 'Start Trial';
  button.addEventListener('click', () => alert(`You selected the ${title}`));

  container.appendChild(titleEl);
  container.appendChild(priceEl);
  container.appendChild(featureList);
  container.appendChild(button);

  return container;
}

// Usage
const cards = [
  {
    title: 'Basic Plan',
    price: '$9.99 /month',
    features: ['1 GB Storage', 'Basic Support', 'All Core Features']
  },
  {
    title: 'Pro Plan',
    price: '$19.99 /month',
    features: ['10 GB Storage', 'Priority Support', 'All Core Features']
  },
  {
    title: 'Enterprise Plan',
    price: '$49.99 /month',
    features: ['Unlimited Storage', '24/7 Support', 'Custom Features']
  }
];

const container = document.getElementById('pricing-container');
cards.forEach(c => container.appendChild(Card(c.title, c.price, c.features)));
