// @ts-ignore
const includesChoice = (allowed, choice) => String(allowed || '').includes(String(choice || ''));

// @ts-ignore
export function compatibilityIssue(type, candidate, chosen) {
  const parts = { ...chosen, [type]: candidate };
  const cpu = parts.CPU;
  const mb = parts.Mainboard;
  const gpu = parts.GPU;
  const ram = parts.RAM;
  const storage = parts.Storage;
  const psu = parts.PSU;
  const pcCase = parts.Case;
  const cooler = parts['CPU Cooler'];

  if (cpu && mb && cpu.socket !== mb.socket) return `CPU socket ${cpu.socket} does not match the mainboard socket ${mb.socket}.`;
  if (cpu && cooler && !includesChoice(cooler.supported_sockets, cpu.socket)) return `The cooler does not support ${cpu.socket}.`;
  if (cpu && cooler && Number(cooler.max_tdp) < Number(cpu.tdp)) return `The cooler cannot handle the CPU's ${cpu.tdp}W TDP.`;
  if (ram && mb && ram.memory_type !== mb.memory_type) return `${ram.memory_type} RAM cannot be used with this ${mb.memory_type} mainboard.`;
  if (ram && mb && Number(ram.speed) > Number(mb.memory_speed)) return `RAM speed exceeds the mainboard limit of ${mb.memory_speed} MHz.`;
  if (ram && mb && Number(ram.module_count) > Number(mb.memory_slots)) return `The mainboard has only ${mb.memory_slots} memory slots.`;
  if (ram && mb && Number(ram.capacity) > Number(mb.max_memory)) return `RAM capacity exceeds the ${mb.max_memory} GB limit.`;
  if (storage && mb && storage.interface === 'NVMe' && Number(mb.m2_slots) <= 0) return 'The mainboard has no M.2 slot for NVMe storage.';
  if (storage && mb && storage.interface === 'SATA' && Number(mb.sata_ports) <= 0) return 'The mainboard has no SATA port.';
  if (gpu && psu && Number(psu.wattage) < Number(gpu.recommended_psu)) return `The GPU requires at least ${gpu.recommended_psu}W PSU.`;
  if (gpu && pcCase && Number(gpu.length) > Number(pcCase.max_gpu_length)) return `The GPU is too long for the case (max ${pcCase.max_gpu_length} mm).`;
  if (mb && pcCase && !includesChoice(pcCase.supported_form_factors, mb.form_factor)) return `The case does not support ${mb.form_factor} motherboards.`;
  if (cooler && pcCase && Number(cooler.height) > 0 && Number(cooler.height) > Number(pcCase.max_cpu_cooler_height)) return `Cooler height exceeds ${pcCase.max_cpu_cooler_height} mm clearance.`;
  if (psu && pcCase && !includesChoice(pcCase.supported_psu_form_factor, psu.form_factor)) return `The case does not support ${psu.form_factor} power supplies.`;
  return null;
}

// @ts-ignore
export function chosenParts(items) {
  // @ts-ignore
  return Object.fromEntries((items || []).map((item) => [item.component_type, item.component]));
}
