import React, { useState } from 'react';

// Main App component
const App = () => {
  // Initial inventory data structure based on the provided CSV snippet.
  // We manually parse the data to create a clear, structured format.
  const initialInventory = [
    {
      category: 'PROTEINAS CRUDA',
      items: [
        { name: 'Pechuga Pollo', inStock: true, quantity: 0 },
        { name: 'Alitas Pollo', inStock: true, quantity: 0 },
        { name: 'Res', inStock: true, quantity: 0 },
        { name: 'Jamon', inStock: true, quantity: 0 },
        { name: 'Salchicha', inStock: true, quantity: 0 },
        { name: 'Tocino', inStock: true, quantity: 0 },
        { name: 'Huevos', inStock: true, quantity: 0 },
        { name: 'Carne Molida', inStock: true, quantity: 0 },
      ],
    },
    {
      category: 'LACTEOS',
      items: [
        { name: 'Queso duro', inStock: true, quantity: 0 },
        { name: 'Queso cheddar liquido', inStock: true, quantity: 0 },
        { name: 'Queso cheddar rebanado', inStock: true, quantity: 0 },
        { name: 'Crema', inStock: true, quantity: 0 },
        { name: 'Quesillo', inStock: true, quantity: 0 },
      ],
    },
    {
      category: 'PANADERIA',
      items: [
        { name: 'Pan de barra', inStock: true, quantity: 0 },
        { name: 'Pan Ciabatta', inStock: true, quantity: 0 },
        { name: 'Pan Bagel', inStock: true, quantity: 0 },
        { name: 'Pan Hotdog', inStock: true, quantity: 0 },
      ],
    },
    {
      category: 'VERDURAS',
      items: [
        { name: 'Lechuga', inStock: true, quantity: 0 },
        { name: 'Tomate', inStock: true, quantity: 0 },
        { name: 'Cebolla', inStock: true, quantity: 0 },
        { name: 'Chile verde', inStock: true, quantity: 0 },
        { name: 'Ajo', inStock: true, quantity: 0 },
        { name: 'Culantro', inStock: true, quantity: 0 },
        { name: 'Cebollin', inStock: true, quantity: 0 },
        { name: 'Perejil', inStock: true, quantity: 0 },
        { name: 'Jalapeño', inStock: true, quantity: 0 },
        { name: 'Repollo', inStock: true, quantity: 0 },
        { name: 'Pepino', inStock: true, quantity: 0 },
        { name: 'Papas', inStock: true, quantity: 0 },
      ],
    },
    {
      category: 'SALSAS',
      items: [
        { name: 'Salsa Ranch', inStock: true, quantity: 0 },
        { name: 'Salsa Barbecue', inStock: true, quantity: 0 },
        { name: 'Salsa Buffalo', inStock: true, quantity: 0 },
        { name: 'Mayonesa', inStock: true, quantity: 0 },
        { name: 'Pepinesa', inStock: true, quantity: 0 },
        { name: 'Ketchup', inStock: true, quantity: 0 },
        { name: 'Mostaza', inStock: true, quantity: 0 },
        { name: 'Salsa Soya', inStock: true, quantity: 0 },
        { name: 'Salsa Inglesa', inStock: true, quantity: 0 },
        { name: 'Salsa Picante', inStock: true, quantity: 0 },
      ],
    },
    {
      category: 'PREPARADOS',
      items: [
        { name: 'Carne Preparada Porcionada', inStock: true, quantity: 0 },
        { name: 'Pollo Preparado Porcionado', inStock: true, quantity: 0 },
        { name: 'Alitas Preparadas', inStock: true, quantity: 0 },
        { name: 'Pechugas Hamburguesa Emp.', inStock: true, quantity: 0 },
        { name: 'Carne Hamburguesa preparada', inStock: true, quantity: 0 },
        { name: 'Chilli Preparado', inStock: true, quantity: 0 },
        { name: 'Jalea', inStock: true, quantity: 0 },
        { name: 'Salsa Roja', inStock: true, quantity: 0 },
        { name: 'Salsa Verde', inStock: true, quantity: 0 },
      ],
    },
  ];

  // State to hold the current inventory, initialized with the data above.
  const [inventory, setInventory] = useState(initialInventory);
  // State to hold the summary text.
  const [summary, setSummary] = useState('');
  // State to show a temporary copy message.
  const [copyMessage, setCopyMessage] = useState('');

  // Function to handle changes to the inStock checkbox.
  const handleInStockChange = (categoryIndex, itemIndex) => {
    // Create a deep copy of the inventory state to avoid direct mutation.
    const newInventory = [...inventory];
    const item = newInventory[categoryIndex].items[itemIndex];

    // Toggle the inStock status.
    item.inStock = !item.inStock;

    // We no longer reset quantity to 0 so the user can track minimum stock.

    // Update the state with the new inventory.
    setInventory(newInventory);
  };

  // Function to handle changes to the quantity input field.
  const handleQuantityChange = (categoryIndex, itemIndex, value) => {
    // Create a deep copy of the inventory state.
    const newInventory = [...inventory];
    const item = newInventory[categoryIndex].items[itemIndex];

    // Convert the input value to a number.
    const newQuantity = Number(value);
    
    // Update the quantity. If the quantity is greater than 0, mark the item as in stock.
    // Ensure the quantity is not negative.
    if (newQuantity >= 0) {
      item.quantity = newQuantity;
      if (newQuantity > 0) {
        item.inStock = true;
      }
    }

    // Update the state.
    setInventory(newInventory);
  };

  // Function to generate the summary of missing and available items.
  const generateSummary = () => {
    let missingItems = [];
    let availableItems = [];
    let reserveItems = [];

    // Loop through each category and item to build the summary lists.
    inventory.forEach(category => {
      category.items.forEach(item => {
        // If the item is marked as out of stock, add it to the missing list.
        if (!item.inStock) {
          // If a quantity is specified for an "out of stock" item, it's a reserve item.
          if (item.quantity > 0) {
            reserveItems.push(`${item.name}: ${item.quantity} unidades`);
          } else {
            // Otherwise, it's a truly missing item.
            missingItems.push(item.name);
          }
        } 
        // If the item is in stock and has a quantity, add it to the available list.
        else if (item.quantity > 0) {
          availableItems.push(`${item.name}: ${item.quantity} unidades`);
        }
      });
    });

    // Construct the final summary text.
    let summaryText = '';
    
    if (missingItems.length > 0) {
      summaryText += '--- Lo que hace falta ---\n';
      summaryText += missingItems.join(', ') + '\n\n';
    }

    if (reserveItems.length > 0) {
      summaryText += '--- Inventario de reserva ---\n';
      summaryText += reserveItems.join('\n') + '\n\n';
    }

    if (availableItems.length > 0) {
      summaryText += '--- Unidades disponibles ---\n';
      summaryText += availableItems.join('\n');
    }

    if (missingItems.length === 0 && availableItems.length === 0 && reserveItems.length === 0) {
      summaryText = 'No se ha registrado inventario. Por favor, actualiza los campos.';
    }

    // Update the summary state.
    setSummary(summaryText);
  };

  // Function to copy the summary text to the clipboard.
  const copySummaryToClipboard = () => {
    // Create a temporary textarea element to hold the text.
    const textarea = document.createElement('textarea');
    textarea.value = summary;
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
      // Use document.execCommand('copy') for clipboard support in iframes.
      document.execCommand('copy');
      setCopyMessage('¡Resumen copiado al portapapeles!');
    } catch (err) {
      setCopyMessage('Error al copiar el resumen.');
    }
    
    // Clean up the temporary textarea.
    document.body.removeChild(textarea);

    // Hide the message after 2 seconds.
    setTimeout(() => {
      setCopyMessage('');
    }, 2000);
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6 sm:p-8">
        {/* Header */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-gray-800 mb-6 sm:mb-8">
          Control de Inventario <span className="text-orange-500">SnackBox</span>
        </h1>
        
        {/* Inventory list section */}
        <div className="space-y-8">
          {inventory.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-gray-50 p-4 rounded-xl shadow-inner">
              {/* Category header */}
              <h2 className="text-2xl font-bold text-orange-500 mb-4 border-b-2 border-orange-200 pb-2">
                {category.category}
              </h2>
              
              {/* Items grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center space-x-4 bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                    {/* Item name */}
                    <span className="flex-1 text-gray-700 font-medium">{item.name}</span>
                    
                    {/* In stock checkbox */}
                    <div className="flex items-center space-x-2">
                      <label htmlFor={`inStock-${categoryIndex}-${itemIndex}`} className="text-sm font-medium text-gray-600">
                        Hay
                      </label>
                      <input
                        type="checkbox"
                        id={`inStock-${categoryIndex}-${itemIndex}`}
                        checked={item.inStock}
                        onChange={() => handleInStockChange(categoryIndex, itemIndex)}
                        className="form-checkbox h-5 w-5 text-orange-500 rounded border-gray-300 focus:ring-orange-400 cursor-pointer"
                      />
                    </div>
                    
                    {/* Quantity input field */}
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(categoryIndex, itemIndex, e.target.value)}
                      min="0"
                      className="w-20 p-2 border border-gray-300 rounded-lg text-center text-sm focus:border-orange-400 focus:ring focus:ring-orange-200 focus:ring-opacity-50 transition-all"
                      placeholder="0"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Summary section */}
        <div className="mt-8">
          <button
            onClick={generateSummary}
            className="w-full bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-opacity-75"
          >
            Generar Resumen
          </button>
          
          {summary && (
            <div className="mt-6 bg-orange-100 p-6 rounded-xl border border-orange-300 relative">
              <h3 className="text-xl font-bold text-orange-700 mb-3">Resumen de Inventario</h3>
              <pre className="whitespace-pre-wrap font-mono text-gray-800 leading-relaxed text-sm">
                {summary}
              </pre>
              <button
                onClick={copySummaryToClipboard}
                className="absolute top-4 right-4 bg-orange-500 text-white text-sm px-3 py-1 rounded-full hover:bg-orange-600 transition-colors"
              >
                Copiar
              </button>
              {copyMessage && (
                <div className="absolute top-16 right-4 text-xs font-bold text-green-700 bg-green-200 px-2 py-1 rounded-full shadow-md animate-fade-in">
                  {copyMessage}
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default App;
