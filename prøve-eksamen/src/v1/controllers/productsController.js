
const path = require('path');
const fs = require('fs/promises');

const dataPath = path.join(__dirname, '..', 'data', 'products.json');

async function loadProducts() {
  const data = await fs.readFile(dataPath, 'utf-8');
  return JSON.parse(data);
}

async function saveProducts(products) {
  await fs.writeFile(dataPath, JSON.stringify(products, null, 2));
}

exports.getAllProducts = async (req, res) => {
  try {
    const products = await loadProducts();
    res.status(200).json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const products = await loadProducts();
    const id = parseInt(req.params.id, 10);
    const product = products.find(p => p.id === id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { productName, price, description } = req.body;
    if (!productName || !price || !description) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const products = await loadProducts();
    const newId = products.length > 0 ? products[products.length - 1].id + 1 : 1;
    const newProduct = { id: newId, productName, price, description };
    products.push(newProduct);

    await saveProducts(products);
    res.status(201).json(newProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const { productName, price, description } = req.body;
    const id = parseInt(req.params.id, 10);

    const products = await loadProducts();
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex < 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const updatedProduct = {
      ...products[productIndex],
      productName: productName || products[productIndex].productName,
      price: price || products[productIndex].price,
      description: description || products[productIndex].description
    };

    products[productIndex] = updatedProduct;
    await saveProducts(products);

    res.status(200).json(updatedProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const products = await loadProducts();

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex < 0) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const [deletedProduct] = products.splice(productIndex, 1);
    await saveProducts(products);
    res.status(200).json(deletedProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
