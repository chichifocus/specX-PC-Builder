from fastapi import FastAPI, HTTPException
from sqlmodel import Session, select

from database import engine, init_db
from models import (
    Category,
    Customer,
    CPU,
    Mainboard,
    GPU,
    RAM,
    Storage,
    PSU,
    Case,
    CPUCooler,
    ComputerSet,
    ComputerSetComponent
)

app = FastAPI(title="DIY PC Builder Midterm")

init_db()

# CATEGORY CRUD
@app.post("/categories", response_model=Category)
def create_category(category: Category):
    category.category_id = None

    with Session(engine) as session:
        session.add(category)
        session.commit()
        session.refresh(category)
        return category

@app.get("/categories", response_model=list[Category])
def get_categories():
    with Session(engine) as session:
        return session.exec(select(Category)).all()

@app.get("/categories/{category_id}", response_model=Category)
def get_category(category_id: int):
    with Session(engine) as session:
        category = session.get(Category, category_id)

        if not category:
            raise HTTPException(status_code=404, detail="Category not found")

        return category

@app.put("/categories/{category_id}", response_model=Category)
def update_category(category_id: int, data: Category):
    with Session(engine) as session:
        category = session.get(Category, category_id)

        if not category:
            raise HTTPException(status_code=404, detail="Category not found")

        category.name = data.name
        category.description = data.description

        session.add(category)
        session.commit()
        session.refresh(category)

        return category

@app.delete("/categories/{category_id}")
def delete_category(category_id: int):
    with Session(engine) as session:
        category = session.get(Category, category_id)

        if not category:
            raise HTTPException(status_code=404, detail="Category not found")

        cpu = session.exec(select(CPU).where(CPU.category_id == category_id)).first()
        mainboard = session.exec(select(Mainboard).where(Mainboard.category_id == category_id)).first()
        gpu = session.exec(select(GPU).where(GPU.category_id == category_id)).first()
        ram = session.exec(select(RAM).where(RAM.category_id == category_id)).first()
        storage = session.exec(select(Storage).where(Storage.category_id == category_id)).first()
        psu = session.exec(select(PSU).where(PSU.category_id == category_id)).first()
        case = session.exec(select(Case).where(Case.category_id == category_id)).first()
        cooler = session.exec(select(CPUCooler).where(CPUCooler.category_id == category_id)).first()

        if cpu or mainboard or gpu or ram or storage or psu or case or cooler:
            raise HTTPException(status_code=400, detail="Category is being used")

        session.delete(category)
        session.commit()

        return {"message": "Category deleted successfully"}

# CUSTOMER CRUD

@app.post("/customers", response_model=Customer)
def create_customer(customer: Customer):
    customer.customer_id = None

    with Session(engine) as session:
        session.add(customer)
        session.commit()
        session.refresh(customer)
        return customer

@app.get("/customers", response_model=list[Customer])
def get_customers():
    with Session(engine) as session:
        return session.exec(select(Customer)).all()

@app.get("/customers/{customer_id}", response_model=Customer)
def get_customer(customer_id: int):
    with Session(engine) as session:
        customer = session.get(Customer, customer_id)

        if not customer:
            raise HTTPException(status_code=404, detail="Customer not found")

        return customer

@app.put("/customers/{customer_id}", response_model=Customer)
def update_customer(customer_id: int, data: Customer):
    with Session(engine) as session:
        customer = session.get(Customer, customer_id)

        if not customer:
            raise HTTPException(status_code=404, detail="Customer not found")

        customer.name = data.name
        customer.email = data.email
        customer.phone = data.phone

        session.add(customer)
        session.commit()
        session.refresh(customer)

        return customer

@app.delete("/customers/{customer_id}")
def delete_customer(customer_id: int):
    with Session(engine) as session:
        customer = session.get(Customer, customer_id)

        if not customer:
            raise HTTPException(status_code=404, detail="Customer not found")

        computer_set = session.exec(
            select(ComputerSet).where(ComputerSet.customer_id == customer_id)
        ).first()

        if computer_set:
            raise HTTPException(status_code=400, detail="Customer has computer sets")

        session.delete(customer)
        session.commit()

        return {"message": "Customer deleted successfully"}

@app.get("/customers/{customer_id}/computer-sets", response_model=list[ComputerSet])
def get_customer_computer_sets(customer_id: int):
    with Session(engine) as session:
        customer = session.get(Customer, customer_id)

        if not customer:
            raise HTTPException(status_code=404, detail="Customer not found")

        return session.exec(
            select(ComputerSet).where(ComputerSet.customer_id == customer_id)
        ).all()

# CPU CRUD
@app.post("/cpus", response_model=CPU)
def create_cpu(cpu: CPU):
    cpu.cpu_id = None

    with Session(engine) as session:
        if not session.get(Category, cpu.category_id):
            raise HTTPException(status_code=400, detail="Category not found")

        session.add(cpu)
        session.commit()
        session.refresh(cpu)

        return cpu

@app.get("/cpus", response_model=list[CPU])
def get_cpus():
    with Session(engine) as session:
        return session.exec(select(CPU)).all()

@app.get("/cpus/{cpu_id}", response_model=CPU)
def get_cpu(cpu_id: int):
    with Session(engine) as session:
        cpu = session.get(CPU, cpu_id)

        if not cpu:
            raise HTTPException(status_code=404, detail="CPU not found")

        return cpu

@app.put("/cpus/{cpu_id}", response_model=CPU)
def update_cpu(cpu_id: int, data: CPU):
    with Session(engine) as session:
        cpu = session.get(CPU, cpu_id)

        if not cpu:
            raise HTTPException(status_code=404, detail="CPU not found")

        for key, value in data.model_dump(exclude={"cpu_id"}).items():
            setattr(cpu, key, value)

        session.add(cpu)
        session.commit()
        session.refresh(cpu)

        return cpu

@app.delete("/cpus/{cpu_id}")
def delete_cpu(cpu_id: int):
    with Session(engine) as session:
        cpu = session.get(CPU, cpu_id)

        if not cpu:
            raise HTTPException(status_code=404, detail="CPU not found")

        used = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.component_type == "CPU",
                ComputerSetComponent.component_id == cpu_id
            )
        ).first()

        if used:
            raise HTTPException(status_code=400, detail="CPU is being used")

        session.delete(cpu)
        session.commit()

        return {"message": "CPU deleted successfully"}

# MAINBOARD CRUD
@app.post("/mainboards", response_model=Mainboard)
def create_mainboard(mainboard: Mainboard):
    mainboard.mainboard_id = None

    with Session(engine) as session:
        if not session.get(Category, mainboard.category_id):
            raise HTTPException(status_code=400, detail="Category not found")

        session.add(mainboard)
        session.commit()
        session.refresh(mainboard)

        return mainboard

@app.get("/mainboards", response_model=list[Mainboard])
def get_mainboards():
    with Session(engine) as session:
        return session.exec(select(Mainboard)).all()

@app.get("/mainboards/{mainboard_id}", response_model=Mainboard)
def get_mainboard(mainboard_id: int):
    with Session(engine) as session:
        mainboard = session.get(Mainboard, mainboard_id)

        if not mainboard:
            raise HTTPException(status_code=404, detail="Mainboard not found")

        return mainboard

@app.put("/mainboards/{mainboard_id}", response_model=Mainboard)
def update_mainboard(mainboard_id: int, data: Mainboard):
    with Session(engine) as session:
        mainboard = session.get(Mainboard, mainboard_id)

        if not mainboard:
            raise HTTPException(status_code=404, detail="Mainboard not found")

        for key, value in data.model_dump(exclude={"mainboard_id"}).items():
            setattr(mainboard, key, value)

        session.add(mainboard)
        session.commit()
        session.refresh(mainboard)

        return mainboard

@app.delete("/mainboards/{mainboard_id}")
def delete_mainboard(mainboard_id: int):
    with Session(engine) as session:
        mainboard = session.get(Mainboard, mainboard_id)

        if not mainboard:
            raise HTTPException(status_code=404, detail="Mainboard not found")

        used = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.component_type == "Mainboard",
                ComputerSetComponent.component_id == mainboard_id
            )
        ).first()

        if used:
            raise HTTPException(status_code=400, detail="Mainboard is being used")

        session.delete(mainboard)
        session.commit()

        return {"message": "Mainboard deleted successfully"}

# GPU CRUD
@app.post("/gpus", response_model=GPU)
def create_gpu(gpu: GPU):
    gpu.gpu_id = None

    with Session(engine) as session:
        if not session.get(Category, gpu.category_id):
            raise HTTPException(status_code=400, detail="Category not found")

        session.add(gpu)
        session.commit()
        session.refresh(gpu)

        return gpu

@app.get("/gpus", response_model=list[GPU])
def get_gpus():
    with Session(engine) as session:
        return session.exec(select(GPU)).all()

@app.get("/gpus/{gpu_id}", response_model=GPU)
def get_gpu(gpu_id: int):
    with Session(engine) as session:
        gpu = session.get(GPU, gpu_id)

        if not gpu:
            raise HTTPException(status_code=404, detail="GPU not found")

        return gpu

@app.put("/gpus/{gpu_id}", response_model=GPU)
def update_gpu(gpu_id: int, data: GPU):
    with Session(engine) as session:
        gpu = session.get(GPU, gpu_id)

        if not gpu:
            raise HTTPException(status_code=404, detail="GPU not found")

        for key, value in data.model_dump(exclude={"gpu_id"}).items():
            setattr(gpu, key, value)

        session.add(gpu)
        session.commit()
        session.refresh(gpu)

        return gpu

@app.delete("/gpus/{gpu_id}")
def delete_gpu(gpu_id: int):
    with Session(engine) as session:
        gpu = session.get(GPU, gpu_id)

        if not gpu:
            raise HTTPException(status_code=404, detail="GPU not found")

        used = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.component_type == "GPU",
                ComputerSetComponent.component_id == gpu_id
            )
        ).first()

        if used:
            raise HTTPException(status_code=400, detail="GPU is being used")

        session.delete(gpu)
        session.commit()

        return {"message": "GPU deleted successfully"}

# RAM CRUD
@app.post("/rams", response_model=RAM)
def create_ram(ram: RAM):
    ram.ram_id = None

    with Session(engine) as session:
        if not session.get(Category, ram.category_id):
            raise HTTPException(status_code=400, detail="Category not found")

        session.add(ram)
        session.commit()
        session.refresh(ram)

        return ram

@app.get("/rams", response_model=list[RAM])
def get_rams():
    with Session(engine) as session:
        return session.exec(select(RAM)).all()

@app.get("/rams/{ram_id}", response_model=RAM)
def get_ram(ram_id: int):
    with Session(engine) as session:
        ram = session.get(RAM, ram_id)

        if not ram:
            raise HTTPException(status_code=404, detail="RAM not found")

        return ram

@app.put("/rams/{ram_id}", response_model=RAM)
def update_ram(ram_id: int, data: RAM):
    with Session(engine) as session:
        ram = session.get(RAM, ram_id)

        if not ram:
            raise HTTPException(status_code=404, detail="RAM not found")

        for key, value in data.model_dump(exclude={"ram_id"}).items():
            setattr(ram, key, value)

        session.add(ram)
        session.commit()
        session.refresh(ram)

        return ram

@app.delete("/rams/{ram_id}")
def delete_ram(ram_id: int):
    with Session(engine) as session:
        ram = session.get(RAM, ram_id)

        if not ram:
            raise HTTPException(status_code=404, detail="RAM not found")

        used = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.component_type == "RAM",
                ComputerSetComponent.component_id == ram_id
            )
        ).first()

        if used:
            raise HTTPException(status_code=400, detail="RAM is being used")

        session.delete(ram)
        session.commit()

        return {"message": "RAM deleted successfully"}

# STORAGE CRUD
@app.post("/storages", response_model=Storage)
def create_storage(storage: Storage):
    storage.storage_id = None

    with Session(engine) as session:
        if not session.get(Category, storage.category_id):
            raise HTTPException(status_code=400, detail="Category not found")

        session.add(storage)
        session.commit()
        session.refresh(storage)

        return storage

@app.get("/storages", response_model=list[Storage])
def get_storages():
    with Session(engine) as session:
        return session.exec(select(Storage)).all()

@app.get("/storages/{storage_id}", response_model=Storage)
def get_storage(storage_id: int):
    with Session(engine) as session:
        storage = session.get(Storage, storage_id)

        if not storage:
            raise HTTPException(status_code=404, detail="Storage not found")

        return storage

@app.put("/storages/{storage_id}", response_model=Storage)
def update_storage(storage_id: int, data: Storage):
    with Session(engine) as session:
        storage = session.get(Storage, storage_id)

        if not storage:
            raise HTTPException(status_code=404, detail="Storage not found")

        for key, value in data.model_dump(exclude={"storage_id"}).items():
            setattr(storage, key, value)

        session.add(storage)
        session.commit()
        session.refresh(storage)

        return storage

@app.delete("/storages/{storage_id}")
def delete_storage(storage_id: int):
    with Session(engine) as session:
        storage = session.get(Storage, storage_id)

        if not storage:
            raise HTTPException(status_code=404, detail="Storage not found")

        used = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.component_type == "Storage",
                ComputerSetComponent.component_id == storage_id
            )
        ).first()

        if used:
            raise HTTPException(status_code=400, detail="Storage is being used")

        session.delete(storage)
        session.commit()

        return {"message": "Storage deleted successfully"}

# PSU CRUD
@app.post("/psus", response_model=PSU)
def create_psu(psu: PSU):
    psu.psu_id = None

    with Session(engine) as session:
        if not session.get(Category, psu.category_id):
            raise HTTPException(status_code=400, detail="Category not found")

        session.add(psu)
        session.commit()
        session.refresh(psu)

        return psu

@app.get("/psus", response_model=list[PSU])
def get_psus():
    with Session(engine) as session:
        return session.exec(select(PSU)).all()

@app.get("/psus/{psu_id}", response_model=PSU)
def get_psu(psu_id: int):
    with Session(engine) as session:
        psu = session.get(PSU, psu_id)

        if not psu:
            raise HTTPException(status_code=404, detail="PSU not found")

        return psu

@app.put("/psus/{psu_id}", response_model=PSU)
def update_psu(psu_id: int, data: PSU):
    with Session(engine) as session:
        psu = session.get(PSU, psu_id)

        if not psu:
            raise HTTPException(status_code=404, detail="PSU not found")

        for key, value in data.model_dump(exclude={"psu_id"}).items():
            setattr(psu, key, value)

        session.add(psu)
        session.commit()
        session.refresh(psu)

        return psu

@app.delete("/psus/{psu_id}")
def delete_psu(psu_id: int):
    with Session(engine) as session:
        psu = session.get(PSU, psu_id)

        if not psu:
            raise HTTPException(status_code=404, detail="PSU not found")

        used = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.component_type == "PSU",
                ComputerSetComponent.component_id == psu_id
            )
        ).first()

        if used:
            raise HTTPException(status_code=400, detail="PSU is being used")

        session.delete(psu)
        session.commit()

        return {"message": "PSU deleted successfully"}

# CASE CRUD
@app.post("/cases", response_model=Case)
def create_case(case: Case):
    case.case_id = None

    with Session(engine) as session:
        if not session.get(Category, case.category_id):
            raise HTTPException(status_code=400, detail="Category not found")

        session.add(case)
        session.commit()
        session.refresh(case)

        return case

@app.get("/cases", response_model=list[Case])
def get_cases():
    with Session(engine) as session:
        return session.exec(select(Case)).all()

@app.get("/cases/{case_id}", response_model=Case)
def get_case(case_id: int):
    with Session(engine) as session:
        case = session.get(Case, case_id)

        if not case:
            raise HTTPException(status_code=404, detail="Case not found")

        return case

@app.put("/cases/{case_id}", response_model=Case)
def update_case(case_id: int, data: Case):
    with Session(engine) as session:
        case = session.get(Case, case_id)

        if not case:
            raise HTTPException(status_code=404, detail="Case not found")

        for key, value in data.model_dump(exclude={"case_id"}).items():
            setattr(case, key, value)

        session.add(case)
        session.commit()
        session.refresh(case)

        return case

@app.delete("/cases/{case_id}")
def delete_case(case_id: int):
    with Session(engine) as session:
        case = session.get(Case, case_id)

        if not case:
            raise HTTPException(status_code=404, detail="Case not found")

        used = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.component_type == "Case",
                ComputerSetComponent.component_id == case_id
            )
        ).first()

        if used:
            raise HTTPException(status_code=400, detail="Case is being used")

        session.delete(case)
        session.commit()

        return {"message": "Case deleted successfully"}

# CPU COOLER CRUD
@app.post("/cpu-coolers", response_model=CPUCooler)
def create_cpu_cooler(cooler: CPUCooler):
    cooler.cooler_id = None

    with Session(engine) as session:
        if not session.get(Category, cooler.category_id):
            raise HTTPException(status_code=400, detail="Category not found")

        session.add(cooler)
        session.commit()
        session.refresh(cooler)

        return cooler

@app.get("/cpu-coolers", response_model=list[CPUCooler])
def get_cpu_coolers():
    with Session(engine) as session:
        return session.exec(select(CPUCooler)).all()

@app.get("/cpu-coolers/{cooler_id}", response_model=CPUCooler)
def get_cpu_cooler(cooler_id: int):
    with Session(engine) as session:
        cooler = session.get(CPUCooler, cooler_id)

        if not cooler:
            raise HTTPException(status_code=404, detail="CPU Cooler not found")

        return cooler

@app.put("/cpu-coolers/{cooler_id}", response_model=CPUCooler)
def update_cpu_cooler(cooler_id: int, data: CPUCooler):
    with Session(engine) as session:
        cooler = session.get(CPUCooler, cooler_id)

        if not cooler:
            raise HTTPException(status_code=404, detail="CPU Cooler not found")

        for key, value in data.model_dump(exclude={"cooler_id"}).items():
            setattr(cooler, key, value)

        session.add(cooler)
        session.commit()
        session.refresh(cooler)

        return cooler

@app.delete("/cpu-coolers/{cooler_id}")
def delete_cpu_cooler(cooler_id: int):
    with Session(engine) as session:
        cooler = session.get(CPUCooler, cooler_id)

        if not cooler:
            raise HTTPException(status_code=404, detail="CPU Cooler not found")

        used = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.component_type == "CPU Cooler",
                ComputerSetComponent.component_id == cooler_id
            )
        ).first()

        if used:
            raise HTTPException(status_code=400, detail="CPU Cooler is being used")

        session.delete(cooler)
        session.commit()

        return {"message": "CPU Cooler deleted successfully"}

# COMPUTER SET CRUD
@app.post("/computer-sets", response_model=ComputerSet)
def create_computer_set(computer_set: ComputerSet):
    computer_set.computer_set_id = None

    with Session(engine) as session:
        customer = session.get(Customer, computer_set.customer_id)

        if not customer:
            raise HTTPException(status_code=404, detail="Customer not found")

        session.add(computer_set)
        session.commit()
        session.refresh(computer_set)

        return computer_set

@app.get("/computer-sets", response_model=list[ComputerSet])
def get_computer_sets():
    with Session(engine) as session:
        return session.exec(select(ComputerSet)).all()

@app.get("/computer-sets/{computer_set_id}", response_model=ComputerSet)
def get_computer_set(computer_set_id: int):
    with Session(engine) as session:
        computer_set = session.get(ComputerSet, computer_set_id)

        if not computer_set:
            raise HTTPException(status_code=404, detail="Computer set not found")

        return computer_set

@app.put("/computer-sets/{computer_set_id}", response_model=ComputerSet)
def update_computer_set(computer_set_id: int, data: ComputerSet):
    with Session(engine) as session:
        computer_set = session.get(ComputerSet, computer_set_id)

        if not computer_set:
            raise HTTPException(status_code=404, detail="Computer set not found")

        if not session.get(Customer, data.customer_id):
            raise HTTPException(status_code=404, detail="Customer not found")

        computer_set.customer_id = data.customer_id
        computer_set.name = data.name

        session.add(computer_set)
        session.commit()
        session.refresh(computer_set)

        return computer_set

@app.delete("/computer-sets/{computer_set_id}")
def delete_computer_set(computer_set_id: int):
    with Session(engine) as session:
        computer_set = session.get(ComputerSet, computer_set_id)

        if not computer_set:
            raise HTTPException(status_code=404, detail="Computer set not found")

        components = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.computer_set_id == computer_set_id
            )
        ).all()

        for component in components:
            session.delete(component)

        session.delete(computer_set)
        session.commit()

        return {"message": "Computer set deleted successfully"}

# ADD COMPONENT TO COMPUTER SET
@app.post("/computer-sets/{computer_set_id}/components/{component_type}/{component_id}")
def add_component_to_set(
    computer_set_id: int,
    component_type: str,
    component_id: int
):
    with Session(engine) as session:
        computer_set = session.get(ComputerSet, computer_set_id)

        if not computer_set:
            raise HTTPException(status_code=404, detail="Computer set not found")

        existing = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.computer_set_id == computer_set_id,
                ComputerSetComponent.component_type == component_type
            )
        ).first()

        if existing:
            raise HTTPException(
                status_code=400,
                detail=f"{component_type} already exists in this computer set"
            )

        cpu = None
        mainboard = None
        gpu = None
        ram = None
        storage = None
        psu = None
        case = None
        cooler = None

        if component_type == "CPU":
            cpu = session.get(CPU, component_id)
            if not cpu:
                raise HTTPException(status_code=404, detail="CPU not found")

        elif component_type == "Mainboard":
            mainboard = session.get(Mainboard, component_id)
            if not mainboard:
                raise HTTPException(status_code=404, detail="Mainboard not found")

        elif component_type == "GPU":
            gpu = session.get(GPU, component_id)
            if not gpu:
                raise HTTPException(status_code=404, detail="GPU not found")

        elif component_type == "RAM":
            ram = session.get(RAM, component_id)
            if not ram:
                raise HTTPException(status_code=404, detail="RAM not found")

        elif component_type == "Storage":
            storage = session.get(Storage, component_id)
            if not storage:
                raise HTTPException(status_code=404, detail="Storage not found")

        elif component_type == "PSU":
            psu = session.get(PSU, component_id)
            if not psu:
                raise HTTPException(status_code=404, detail="PSU not found")

        elif component_type == "Case":
            case = session.get(Case, component_id)
            if not case:
                raise HTTPException(status_code=404, detail="Case not found")

        elif component_type == "CPU Cooler":
            cooler = session.get(CPUCooler, component_id)
            if not cooler:
                raise HTTPException(status_code=404, detail="CPU Cooler not found")

        else:
            raise HTTPException(status_code=400, detail="Invalid component type")

        all_components = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.computer_set_id == computer_set_id
            )
        ).all()

        for item in all_components:
            if item.component_type == "CPU":
                cpu = session.get(CPU, item.component_id)
            elif item.component_type == "Mainboard":
                mainboard = session.get(Mainboard, item.component_id)
            elif item.component_type == "GPU":
                gpu = session.get(GPU, item.component_id)
            elif item.component_type == "RAM":
                ram = session.get(RAM, item.component_id)
            elif item.component_type == "Storage":
                storage = session.get(Storage, item.component_id)
            elif item.component_type == "PSU":
                psu = session.get(PSU, item.component_id)
            elif item.component_type == "Case":
                case = session.get(Case, item.component_id)
            elif item.component_type == "CPU Cooler":
                cooler = session.get(CPUCooler, item.component_id)

        if cpu and mainboard:
            if cpu.socket != mainboard.socket:
                raise HTTPException(
                    status_code=400,
                    detail="CPU and Mainboard socket are incompatible"
                )

        if cpu and cooler:
            if cpu.socket not in cooler.supported_sockets:
                raise HTTPException(
                    status_code=400,
                    detail="CPU socket is not supported by CPU Cooler"
                )

            if cooler.max_tdp < cpu.tdp:
                raise HTTPException(
                    status_code=400,
                    detail="CPU Cooler TDP capacity is insufficient"
                )

        if ram and mainboard:
            if ram.memory_type != mainboard.memory_type:
                raise HTTPException(
                    status_code=400,
                    detail="RAM memory type is incompatible with Mainboard"
                )

            if ram.speed > mainboard.memory_speed:
                raise HTTPException(
                    status_code=400,
                    detail="RAM speed exceeds Mainboard supported speed"
                )

            if ram.module_count > mainboard.memory_slots:
                raise HTTPException(
                    status_code=400,
                    detail="Too many RAM modules"
                )

            if ram.capacity > mainboard.max_memory:
                raise HTTPException(
                    status_code=400,
                    detail="RAM capacity exceeds Mainboard maximum memory"
                )

        if storage and mainboard:
            if storage.interface == "NVMe" and mainboard.m2_slots <= 0:
                raise HTTPException(
                    status_code=400,
                    detail="Mainboard does not have an M.2 slot"
                )

            if storage.interface == "SATA" and mainboard.sata_ports <= 0:
                raise HTTPException(
                    status_code=400,
                    detail="Mainboard does not have a SATA port"
                )

        if gpu and psu:
            if psu.wattage < gpu.recommended_psu:
                raise HTTPException(
                    status_code=400,
                    detail="PSU wattage is insufficient for GPU"
                )

        if gpu and case:
            if gpu.length > case.max_gpu_length:
                raise HTTPException(
                    status_code=400,
                    detail="GPU is too long for the Case"
                )

        if mainboard and case:
            if mainboard.form_factor not in case.supported_form_factors:
                raise HTTPException(
                    status_code=400,
                    detail="Mainboard form factor is not supported by Case"
                )

        if cooler and case:
            if cooler.height > 0 and cooler.height > case.max_cpu_cooler_height:
                raise HTTPException(
                    status_code=400,
                    detail="CPU Cooler is too tall for Case"
                )

        if psu and case:
            if psu.form_factor not in case.supported_psu_form_factor:
                raise HTTPException(
                    status_code=400,
                    detail="PSU form factor is not supported by Case"
                )

        new_component = ComputerSetComponent(
            computer_set_id=computer_set_id,
            component_type=component_type,
            component_id=component_id
        )

        session.add(new_component)
        session.commit()
        session.refresh(new_component)

        return {
            "message": "Component added successfully",
            "component": new_component
        }

# GET ALL COMPONENTS IN COMPUTER SET
# Returns every attribute of each component
@app.get("/computer-sets/{computer_set_id}/components")
def get_set_components(computer_set_id: int):
    with Session(engine) as session:
        computer_set = session.get(ComputerSet, computer_set_id)

        if not computer_set:
            raise HTTPException(status_code=404, detail="Computer set not found")

        components = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.computer_set_id == computer_set_id
            )
        ).all()

        result = []

        for item in components:
            if item.component_type == "CPU":
                component = session.get(CPU, item.component_id)
            elif item.component_type == "Mainboard":
                component = session.get(Mainboard, item.component_id)
            elif item.component_type == "GPU":
                component = session.get(GPU, item.component_id)
            elif item.component_type == "RAM":
                component = session.get(RAM, item.component_id)
            elif item.component_type == "Storage":
                component = session.get(Storage, item.component_id)
            elif item.component_type == "PSU":
                component = session.get(PSU, item.component_id)
            elif item.component_type == "Case":
                component = session.get(Case, item.component_id)
            elif item.component_type == "CPU Cooler":
                component = session.get(CPUCooler, item.component_id)
            else:
                component = None

            if component:
                result.append({
                    "component_type": item.component_type,
                    "component": component.model_dump()
                })

        return result

# REPLACE COMPONENT IN COMPUTER SET
@app.put("/computer-sets/{computer_set_id}/components/{component_type}/{component_id}")
def replace_component(
    computer_set_id: int,
    component_type: str,
    component_id: int,
    new_component_id: int
):
    with Session(engine) as session:
        computer_set = session.get(ComputerSet, computer_set_id)

        if not computer_set:
            raise HTTPException(status_code=404, detail="Computer set not found")

        current = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.computer_set_id == computer_set_id,
                ComputerSetComponent.component_type == component_type,
                ComputerSetComponent.component_id == component_id
            )
        ).first()

        if not current:
            raise HTTPException(status_code=404, detail="Current component not found in set")

        new_cpu = None
        new_mainboard = None
        new_gpu = None
        new_ram = None
        new_storage = None
        new_psu = None
        new_case = None
        new_cooler = None

        if component_type == "CPU":
            new_cpu = session.get(CPU, new_component_id)
            if not new_cpu:
                raise HTTPException(status_code=404, detail="New CPU not found")

        elif component_type == "Mainboard":
            new_mainboard = session.get(Mainboard, new_component_id)
            if not new_mainboard:
                raise HTTPException(status_code=404, detail="New Mainboard not found")

        elif component_type == "GPU":
            new_gpu = session.get(GPU, new_component_id)
            if not new_gpu:
                raise HTTPException(status_code=404, detail="New GPU not found")

        elif component_type == "RAM":
            new_ram = session.get(RAM, new_component_id)
            if not new_ram:
                raise HTTPException(status_code=404, detail="New RAM not found")

        elif component_type == "Storage":
            new_storage = session.get(Storage, new_component_id)
            if not new_storage:
                raise HTTPException(status_code=404, detail="New Storage not found")

        elif component_type == "PSU":
            new_psu = session.get(PSU, new_component_id)
            if not new_psu:
                raise HTTPException(status_code=404, detail="New PSU not found")

        elif component_type == "Case":
            new_case = session.get(Case, new_component_id)
            if not new_case:
                raise HTTPException(status_code=404, detail="New Case not found")

        elif component_type == "CPU Cooler":
            new_cooler = session.get(CPUCooler, new_component_id)
            if not new_cooler:
                raise HTTPException(status_code=404, detail="New CPU Cooler not found")

        else:
            raise HTTPException(status_code=400, detail="Invalid component type")

        cpu = new_cpu
        mainboard = new_mainboard
        gpu = new_gpu
        ram = new_ram
        storage = new_storage
        psu = new_psu
        case = new_case
        cooler = new_cooler

        components = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.computer_set_id == computer_set_id
            )
        ).all()

        for item in components:
            if item.component_type == "CPU" and component_type != "CPU":
                cpu = session.get(CPU, item.component_id)

            elif item.component_type == "Mainboard" and component_type != "Mainboard":
                mainboard = session.get(Mainboard, item.component_id)

            elif item.component_type == "GPU" and component_type != "GPU":
                gpu = session.get(GPU, item.component_id)

            elif item.component_type == "RAM" and component_type != "RAM":
                ram = session.get(RAM, item.component_id)

            elif item.component_type == "Storage" and component_type != "Storage":
                storage = session.get(Storage, item.component_id)

            elif item.component_type == "PSU" and component_type != "PSU":
                psu = session.get(PSU, item.component_id)

            elif item.component_type == "Case" and component_type != "Case":
                case = session.get(Case, item.component_id)

            elif item.component_type == "CPU Cooler" and component_type != "CPU Cooler":
                cooler = session.get(CPUCooler, item.component_id)

        if cpu and mainboard:
            if cpu.socket != mainboard.socket:
                raise HTTPException(
                    status_code=400,
                    detail="CPU and Mainboard socket are incompatible"
                )

        if cpu and cooler:
            if cpu.socket not in cooler.supported_sockets:
                raise HTTPException(
                    status_code=400,
                    detail="CPU socket is not supported by CPU Cooler"
                )

            if cooler.max_tdp < cpu.tdp:
                raise HTTPException(
                    status_code=400,
                    detail="CPU Cooler TDP capacity is insufficient"
                )

        if ram and mainboard:
            if ram.memory_type != mainboard.memory_type:
                raise HTTPException(
                    status_code=400,
                    detail="RAM memory type is incompatible with Mainboard"
                )

            if ram.speed > mainboard.memory_speed:
                raise HTTPException(
                    status_code=400,
                    detail="RAM speed exceeds Mainboard supported speed"
                )

            if ram.module_count > mainboard.memory_slots:
                raise HTTPException(
                    status_code=400,
                    detail="Too many RAM modules"
                )

            if ram.capacity > mainboard.max_memory:
                raise HTTPException(
                    status_code=400,
                    detail="RAM capacity exceeds Mainboard maximum memory"
                )

        if storage and mainboard:
            if storage.interface == "NVMe" and mainboard.m2_slots <= 0:
                raise HTTPException(
                    status_code=400,
                    detail="Mainboard does not have an M.2 slot"
                )

            if storage.interface == "SATA" and mainboard.sata_ports <= 0:
                raise HTTPException(
                    status_code=400,
                    detail="Mainboard does not have a SATA port"
                )

        if gpu and psu:
            if psu.wattage < gpu.recommended_psu:
                raise HTTPException(
                    status_code=400,
                    detail="PSU wattage is insufficient for GPU"
                )

        if gpu and case:
            if gpu.length > case.max_gpu_length:
                raise HTTPException(
                    status_code=400,
                    detail="GPU is too long for Case"
                )

        if mainboard and case:
            if mainboard.form_factor not in case.supported_form_factors:
                raise HTTPException(
                    status_code=400,
                    detail="Mainboard form factor is not supported by Case"
                )

        if cooler and case:
            if cooler.height > 0 and cooler.height > case.max_cpu_cooler_height:
                raise HTTPException(
                    status_code=400,
                    detail="CPU Cooler is too tall for Case"
                )

        if psu and case:
            if psu.form_factor not in case.supported_psu_form_factor:
                raise HTTPException(
                    status_code=400,
                    detail="PSU form factor is not supported by Case"
                )

        current.component_id = new_component_id

        session.add(current)
        session.commit()
        session.refresh(current)

        return {
            "message": "Component replaced successfully",
            "component": current
        }

# REMOVE COMPONENT FROM COMPUTER SET
@app.delete("/computer-sets/{computer_set_id}/components/{component_type}/{component_id}")
def remove_component_from_set(
    computer_set_id: int,
    component_type: str,
    component_id: int
):
    with Session(engine) as session:
        component = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.computer_set_id == computer_set_id,
                ComputerSetComponent.component_type == component_type,
                ComputerSetComponent.component_id == component_id
            )
        ).first()

        if not component:
            raise HTTPException(
                status_code=404,
                detail="Component not found in computer set"
            )

        session.delete(component)
        session.commit()

        return {"message": "Component removed successfully"}

# COPY COMPUTER SET
@app.post("/computer-sets/{computer_set_id}/copy", response_model=ComputerSet)
def copy_computer_set(
    computer_set_id: int,
    customer_id: int,
    name: str
):
    with Session(engine) as session:
        original = session.get(ComputerSet, computer_set_id)

        if not original:
            raise HTTPException(status_code=404, detail="Original set not found")

        customer = session.get(Customer, customer_id)

        if not customer:
            raise HTTPException(status_code=404, detail="Customer not found")

        new_set = ComputerSet(
            customer_id=customer_id,
            name=name
        )

        session.add(new_set)
        session.commit()
        session.refresh(new_set)

        components = session.exec(
            select(ComputerSetComponent).where(
                ComputerSetComponent.computer_set_id == computer_set_id
            )
        ).all()

        for component in components:
            copied_component = ComputerSetComponent(
                computer_set_id=new_set.computer_set_id,
                component_type=component.component_type,
                component_id=component.component_id
            )

            session.add(copied_component)

        session.commit()
        session.refresh(new_set)

        return new_set