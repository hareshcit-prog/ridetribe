// Reusable Components

const Input = ({ label, id, type = 'text', placeholder = '', value = '', required = false }) => `
    <div class="form-group slide-in-up">
        <label for="${id}" class="form-label">${label}${required ? ' <span style="color:var(--error-red)">*</span>' : ''}</label>
        <input 
            type="${type}" 
            id="${id}" 
            name="${id}" 
            class="form-input" 
            placeholder="${placeholder}" 
            value="${value}"
            ${required ? 'required' : ''}
        >
    </div>
`;

const Select = ({ label, id, options, required = false }) => `
    <div class="form-group slide-in-up">
        <label for="${id}" class="form-label">${label}${required ? ' <span style="color:var(--error-red)">*</span>' : ''}</label>
        <select id="${id}" name="${id}" class="form-select" ${required ? 'required' : ''}>
            <option value="" disabled selected>Select an option</option>
            ${options.map(opt => `<option value="${opt.value || opt}">${opt.label || opt}</option>`).join('')}
        </select>
    </div>
`;

// Motorcycle Brands
const MotorcycleBrands = [
    'Royal Enfield', 'KTM', 'BMW Motorrad', 'Yamaha', 
    'Kawasaki', 'Ducati', 'Honda', 'Triumph', 
    'Bajaj', 'Hero', 'TVS', 'Harley Davidson', 'Other'
];

const BrandSelect = ({ id = 'bikeBrand', label = 'Bike Brand', required = true }) => {
    return Select({ label, id, options: MotorcycleBrands, required });
};

// Common Brand Icon mapper
const getBrandIcon = (brand) => {
    // We mock icons as text emojis/short names for UI simplicity, 
    // ideally these would be SVG paths or images.
    switch(brand) {
        case 'Royal Enfield': return '🏍️ RE';
        case 'KTM': return '🟠 KTM';
        case 'BMW Motorrad': return '🔵 BMW';
        case 'Ducati': return '🔴 DUC';
        case 'Harley Davidson': return '🦅 HD';
        default: return '🏍️ ' + brand.substring(0,3).toUpperCase();
    }
};

window.Components = {
    Input,
    Select,
    BrandSelect,
    MotorcycleBrands,
    getBrandIcon
};
