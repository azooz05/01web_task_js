// قراءة المهام المحفوظة
        let tasks = JSON.parse(
            localStorage.getItem("tasks")
        ) || [];

        let editingId = null;
        let currentFilter = "all";

        const taskForm = document.getElementById("taskForm");
        const taskInput = document.getElementById("taskInput");
        const taskList = document.getElementById("taskList");
        const submitBtn = document.getElementById("submitBtn");
        const counter = document.getElementById("counter");


        // حفظ المهام في Local Storage
        function saveTasks() {

            localStorage.setItem(
                "tasks",
                JSON.stringify(tasks)
            );

        }


        // READ: عرض المهام
        function displayTasks() {

            taskList.innerHTML = "";

            let filteredTasks = tasks.filter(task => {

                if (currentFilter === "active") {
                    return !task.completed;
                }

                if (currentFilter === "done") {
                    return task.completed;
                }

                return true;

            });


            if (filteredTasks.length === 0) {

                taskList.innerHTML =
                    '<li class="empty">No tasks at the moment</li>';

            }


            filteredTasks.forEach(task => {

                const li = document.createElement("li");

                li.className = task.completed
                    ? "task done"
                    : "task";


                // Checkbox
                const checkbox = document.createElement("input");

                checkbox.type = "checkbox";
                checkbox.checked = task.completed;

                checkbox.addEventListener("change", () => {

                    toggleTask(task.id);

                });


                // نص المهمة
                const span = document.createElement("span");

                span.textContent = task.title;


                //Edit
                const editBtn = document.createElement("button");

                editBtn.textContent = "edit";
                editBtn.className = "edit-btn";

                editBtn.addEventListener("click", () => {

                    editTask(task.id);

                });


                //  Delet
                const deleteBtn = document.createElement("button");

                deleteBtn.textContent = "delet";
                deleteBtn.className = "delete-btn";

                deleteBtn.addEventListener("click", () => {

                    deleteTask(task.id);

                });


                li.append(
                    checkbox,
                    span,
                    editBtn,
                    deleteBtn
                );

                taskList.appendChild(li);

            });


            const remaining = tasks.filter(
                task => !task.completed
            ).length;

            counter.textContent =
                `Number of task: ${tasks.length} | Remaining:  ${remaining}`;

        }


        // CREATE
        taskForm.addEventListener("submit", function(e) {

            e.preventDefault();

            const title = taskInput.value.trim();

            if (title === "") {

                alert("Pleas write a task first");

                return;

            }


            // UPDATE: حفظ التعديل
            if (editingId !== null) {

                const task = tasks.find(
                    task => task.id === editingId
                );

                if (task) {
                    task.title = title;
                }

                editingId = null;

                submitBtn.textContent = "Adding task";

            }

            else {

                const newTask = {

                    id: Date.now(),

                    title: title,

                    completed: false

                };

                tasks.push(newTask);

            }


            saveTasks();

            displayTasks();

            taskInput.value = "";

        });


        // UPDATE: تعديل المهمة
        function editTask(id) {

            const task = tasks.find(
                task => task.id === id
            );

            if (!task) return;

            taskInput.value = task.title;

            editingId = id;

            submitBtn.textContent = "Save";

            taskInput.focus();

        }


        // DELETE: حذف المهمة
        function deleteTask(id) {

            tasks = tasks.filter(
                task => task.id !== id
            );

            if (editingId === id) {

                editingId = null;

                taskInput.value = "";

                submitBtn.textContent = "Adding task +";

            }

            saveTasks();

            displayTasks();

        }


        // تغيير حالة المهمة
        function toggleTask(id) {

            const task = tasks.find(
                task => task.id === id
            );

            if (task) {

                task.completed = !task.completed;

            }

            saveTasks();

            displayTasks();

        }


        // فلترة المهام
        document.querySelectorAll(".filter-btn").forEach(button => {

            button.addEventListener("click", function() {

                currentFilter = this.dataset.filter;

                document.querySelectorAll(".filter-btn").forEach(btn => {

                    btn.classList.remove("active");

                });

                this.classList.add("active");

                displayTasks();

            });

        });


        // عرض المهام عند تشغيل الصفحة
        displayTasks();
