import { useState } from 'react';

function OrderStatusModal({ isOpen, onClose, onConfirm, currentStatus }) {
    const [selectedStatus, setSelectedStatus] = useState(currentStatus);

    const statusOptions = [
        { value: 'received', label: 'Recibido', color: 'bg-blue-500' },
        { value: 'confirmed', label: 'Confirmado', color: 'bg-yellow-500' },
        { value: 'delivered', label: 'Entregado', color: 'bg-green-500' },
        { value: 'cancelled', label: 'Cancelado', color: 'bg-red-500' }
    ];

    const handleConfirm = () => {
        onConfirm(selectedStatus);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Actualizar Estado de Orden</h2>
                
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Seleccionar nuevo estado:
                    </label>
                    <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800"
                    >
                        {statusOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-gray-600 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleConfirm}
                        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                    >
                        Actualizar
                    </button>
                </div>
            </div>
        </div>
    );
}

export default OrderStatusModal;