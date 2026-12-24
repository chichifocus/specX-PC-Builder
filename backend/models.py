from sqlmodel import SQLModel, Field
class Category(SQLModel, table=True):
    __tablename__ = "categories"
    category_id: int | None = Field(default=None, primary_key=True)
    name: str
    description: str
class Customer(SQLModel, table=True):
    __tablename__ = "customers"
    customer_id: int | None = Field(default=None, primary_key=True)
    name: str
    email: str
    phone: str
class CPU(SQLModel, table=True):
    __tablename__ = "cpus"
    cpu_id: int | None = Field(default=None, primary_key=True)
    category_id: int = Field(foreign_key="categories.category_id")
    brand: str
    model: str
    price: float  # Price in Baht
    stock: int
    warranty_years: int
    description: str
    socket: str
    cores: int
    threads: int
    base_clock: float  # GHz
    boost_clock: float  # GHz
    cache: int  # MB
    tdp: int  # Watt
    integrated_graphics: str
class Mainboard(SQLModel, table=True):
    __tablename__ = "mainboards"
    mainboard_id: int | None = Field(default=None, primary_key=True)
    category_id: int = Field(foreign_key="categories.category_id")
    brand: str
    model: str
    price: float
    stock: int
    warranty_years: int
    description: str
    socket: str
    chipset: str
    memory_type: str
    memory_slots: int
    max_memory: int  # GB
    memory_speed: int  # MHz
    form_factor: str
    m2_slots: int
    sata_ports: int
    wifi: bool
    bluetooth: bool
    lan_speed: str
class GPU(SQLModel, table=True):
    __tablename__ = "gpus"
    gpu_id: int | None = Field(default=None, primary_key=True)
    category_id: int = Field(foreign_key="categories.category_id")
    brand: str
    model: str
    price: float
    stock: int
    warranty_years: int
    description: str
    chipset: str
    vram: int  # GB
    memory_type: str
    memory_bus: int  # bit
    boost_clock: float  # GHz
    power_consumption: int  # Watt
    recommended_psu: int  # Watt
    power_connector: str
    length: int  # mm
    slots: float
class RAM(SQLModel, table=True):
    __tablename__ = "rams"
    ram_id: int | None = Field(default=None, primary_key=True)
    category_id: int = Field(foreign_key="categories.category_id")
    brand: str
    model: str
    price: float
    stock: int
    warranty_years: int
    description: str
    memory_type: str
    capacity: int  # Total GB
    speed: int  # MHz
    cas_latency: str
    voltage: float
    module_count: int
class Storage(SQLModel, table=True):
    __tablename__ = "storages"
    storage_id: int | None = Field(default=None, primary_key=True)
    category_id: int = Field(foreign_key="categories.category_id")
    brand: str
    model: str
    price: float
    stock: int
    warranty_years: int
    description: str
    storage_type: str
    interface: str
    capacity: int  # GB
    form_factor: str
    read_speed: int  # MB/s
    write_speed: int  # MB/s
class PSU(SQLModel, table=True):
    __tablename__ = "psus"
    psu_id: int | None = Field(default=None, primary_key=True)
    category_id: int = Field(foreign_key="categories.category_id")
    brand: str
    model: str
    price: float
    stock: int
    warranty_years: int
    description: str
    wattage: int
    efficiency_rating: str
    modular_type: str
    form_factor: str
    cpu_connectors: str
    pcie_connectors: str
    length: int  # mm
class Case(SQLModel, table=True):
    __tablename__ = "cases"
    case_id: int | None = Field(default=None, primary_key=True)
    category_id: int = Field(foreign_key="categories.category_id")
    brand: str
    model: str
    price: float
    stock: int
    warranty_years: int
    description: str
    case_type: str
    supported_form_factors: str
    max_gpu_length: int  # mm
    max_cpu_cooler_height: int  # mm
    supported_psu_form_factor: str
    radiator_support: str
    dimensions: str
class CPUCooler(SQLModel, table=True):
    __tablename__ = "cpu_coolers"
    cooler_id: int | None = Field(default=None, primary_key=True)
    category_id: int = Field(foreign_key="categories.category_id")
    brand: str
    model: str
    price: float
    stock: int
    warranty_years: int
    description: str
    cooler_type: str
    supported_sockets: str
    max_tdp: int  # Watt
    fan_size: int  # mm
    height: int  # mm
    radiator_size: int | None = None  # mm
class ComputerSet(SQLModel, table=True):
    __tablename__ = "computer_sets"
    computer_set_id: int | None = Field(default=None, primary_key=True)
    customer_id: int = Field(foreign_key="customers.customer_id")
    name: str
class ComputerSetComponent(SQLModel, table=True):
    __tablename__ = "computer_set_components"
    set_component_id: int | None = Field(default=None, primary_key=True)
    computer_set_id: int = Field(foreign_key="computer_sets.computer_set_id")
    component_type: str
    component_id: int
