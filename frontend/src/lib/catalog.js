export const TYPES = [
  { key: 'CPU', slug: 'cpus', id: 'cpu_id', subtitle: 'Processors', number: '01' },
  { key: 'Mainboard', slug: 'mainboards', id: 'mainboard_id', subtitle: 'Motherboards', number: '02' },
  { key: 'GPU', slug: 'gpus', id: 'gpu_id', subtitle: 'Graphics cards', number: '03' },
  { key: 'RAM', slug: 'rams', id: 'ram_id', subtitle: 'Memory', number: '04' },
  { key: 'Storage', slug: 'storages', id: 'storage_id', subtitle: 'SSDs & drives', number: '05' },
  { key: 'PSU', slug: 'psus', id: 'psu_id', subtitle: 'Power supplies', number: '06' },
  { key: 'Case', slug: 'cases', id: 'case_id', subtitle: 'PC cases', number: '07' },
  { key: 'CPU Cooler', slug: 'cpu-coolers', id: 'cooler_id', subtitle: 'Cooling', number: '08' }
];

// @ts-ignore
export function typeInfo(type) {
  return TYPES.find((item) => item.key === type);
}

// @ts-ignore
export function partId(type, part) {
  // @ts-ignore
  return part?.[typeInfo(type)?.id];
}

// @ts-ignore
const number = (name, label, step = '1') => ({ name, label, kind: 'number', step, required: true });
// @ts-ignore
const text = (name, label, example = '') => ({ name, label, kind: 'text', example, required: true });
// @ts-ignore
const toggle = (name, label) => ({ name, label, kind: 'boolean', required: false });

export const COMMON_FIELDS = [
  text('brand', 'Brand', 'AMD, Intel, Corsair...'),
  text('model', 'Model', 'Product name'),
  number('price', 'Price (THB)', '0.01'),
  number('stock', 'Available stock'),
  number('warranty_years', 'Warranty (years)'),
  { name: 'description', label: 'Description', kind: 'textarea', required: true }
];

export const PART_FIELDS = {
  CPU: [text('socket', 'CPU socket', 'AM5, LGA1700'), number('cores', 'Cores'), number('threads', 'Threads'), number('base_clock', 'Base clock (GHz)', '0.01'), number('boost_clock', 'Boost clock (GHz)', '0.01'), number('cache', 'Cache (MB)'), number('tdp', 'TDP (W)'), text('integrated_graphics', 'Integrated graphics', 'Radeon Graphics / None')],
  Mainboard: [text('socket', 'CPU socket', 'AM5'), text('chipset', 'Chipset', 'B650'), text('memory_type', 'Memory type', 'DDR5'), number('memory_slots', 'RAM slots'), number('max_memory', 'Max memory (GB)'), number('memory_speed', 'Max RAM speed (MHz)'), text('form_factor', 'Form factor', 'ATX / Micro-ATX'), number('m2_slots', 'M.2 slots'), number('sata_ports', 'SATA ports'), toggle('wifi', 'Built-in Wi-Fi'), toggle('bluetooth', 'Bluetooth'), text('lan_speed', 'LAN speed', '2.5Gbps')],
  GPU: [text('chipset', 'GPU chipset', 'RTX 4060'), number('vram', 'VRAM (GB)'), text('memory_type', 'VRAM type', 'GDDR6'), number('memory_bus', 'Memory bus (bit)'), number('boost_clock', 'Boost clock (GHz)', '0.01'), number('power_consumption', 'Power draw (W)'), number('recommended_psu', 'Recommended PSU (W)'), text('power_connector', 'Power connector', '8-pin'), number('length', 'Card length (mm)'), number('slots', 'Slot width', '0.1')],
  RAM: [text('memory_type', 'Memory type', 'DDR5'), number('capacity', 'Kit capacity (GB)'), number('speed', 'Speed (MHz)'), text('cas_latency', 'CAS latency', 'CL36'), number('voltage', 'Voltage (V)', '0.01'), number('module_count', 'Number of modules')],
  Storage: [text('storage_type', 'Drive type', 'SSD'), text('interface', 'Interface', 'NVMe / SATA'), number('capacity', 'Capacity (GB)'), text('form_factor', 'Form factor', 'M.2 2280'), number('read_speed', 'Read speed (MB/s)'), number('write_speed', 'Write speed (MB/s)')],
  PSU: [number('wattage', 'Wattage (W)'), text('efficiency_rating', 'Efficiency', '80+ Gold'), text('modular_type', 'Cable type', 'Full Modular'), text('form_factor', 'Form factor', 'ATX'), text('cpu_connectors', 'CPU connectors', '1x 8-pin EPS'), text('pcie_connectors', 'PCIe connectors', '2x 8-pin'), number('length', 'PSU length (mm)')],
  Case: [text('case_type', 'Case style', 'Mid Tower'), text('supported_form_factors', 'Supported boards', 'ATX,Micro-ATX,Mini-ITX'), number('max_gpu_length', 'Max GPU length (mm)'), number('max_cpu_cooler_height', 'Max cooler height (mm)'), text('supported_psu_form_factor', 'Supported PSU', 'ATX'), text('radiator_support', 'Radiator support', '120/240/360mm'), text('dimensions', 'Dimensions', '450 x 210 x 460 mm')],
  'CPU Cooler': [text('cooler_type', 'Cooler type', 'Air / Liquid'), text('supported_sockets', 'Supported sockets', 'AM4,AM5,LGA1700'), number('max_tdp', 'Cooling capacity (W)'), number('fan_size', 'Fan size (mm)'), number('height', 'Cooler height (mm)'), { ...number('radiator_size', 'Radiator size (mm)'), required: false }]
};

// @ts-ignore
export function allFields(type) { return [...COMMON_FIELDS, ...(PART_FIELDS[type] || [])]; }

// @ts-ignore
export function partHighlights(type, item) {
  if (!item) return [];
  const labels = {
    CPU: [[item.cores, 'cores'], [item.threads, 'threads'], [item.socket, 'socket'], [item.tdp, 'W TDP']],
    Mainboard: [[item.socket, 'socket'], [item.chipset, 'chipset'], [item.memory_type, 'memory'], [item.form_factor, 'size']],
    GPU: [[item.vram, 'GB VRAM'], [item.chipset, 'chipset'], [item.length, 'mm'], [item.recommended_psu, 'W PSU']],
    RAM: [[item.capacity, 'GB'], [item.memory_type, 'type'], [item.speed, 'MHz'], [item.module_count, 'sticks']],
    Storage: [[item.capacity, 'GB'], [item.interface, 'interface'], [item.read_speed, 'MB/s read']],
    PSU: [[item.wattage, 'W'], [item.efficiency_rating, 'efficiency'], [item.form_factor, 'size']],
    Case: [[item.case_type, 'style'], [item.max_gpu_length, 'mm GPU'], [item.supported_form_factors, 'boards']],
    'CPU Cooler': [[item.cooler_type, 'type'], [item.max_tdp, 'W cooling'], [item.supported_sockets, 'socket']]
  };
  // @ts-ignore
  return (labels[type] || []).filter(([value]) => value !== undefined && value !== null && value !== '').slice(0, 4);
}

// @ts-ignore
export function baht(value) {
  return new Intl.NumberFormat('en-TH', { style: 'currency', currency: 'THB', maximumFractionDigits: 0 }).format(Number(value || 0));
}

// @ts-ignore
export function totalPrice(parts) {
  // @ts-ignore
  return (parts || []).reduce((sum, item) => sum + Number(item.component?.price || 0), 0);
}
