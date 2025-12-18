import * as Icon from 'react-bootstrap-icons';
import { useState, useEffect } from 'react';
import { auth, db } from '../../firebaseConnection';
import { signOut } from 'firebase/auth';
import { doc, deleteDoc, addDoc, updateDoc, collection, orderBy, query, where, onSnapshot } from 'firebase/firestore';

function Admin() {
    const [taskInput, setTaskInput] = useState('');
    const [user, setUser] = useState({});
    const [tasks, setTasks] = useState([]);
    const [edit, setEdit] = useState({});

    useEffect(() => {
        async function loadTasks() {
            const userDetail = localStorage.getItem('@todoListUser');
            setUser(JSON.parse(userDetail));

            if (userDetail) {
                const data = JSON.parse(userDetail);

                const taskRef = collection(db, "tasks");
                const q = query(taskRef, orderBy("createdAt", "desc"), where("userUID", "==", data?.uid));
                const unsub = onSnapshot(q, (snapshot) => {
                    let lista = [];
                    snapshot.forEach((doc) => {
                        lista.push({
                            id: doc.id,
                            task: doc.data().task,
                            createdAt: doc.data().createdAt,
                            userUID: doc.data().userUID
                        });
                    })

                    setTasks(lista);
                })
            }
        }

        loadTasks();
    }, []);

    async function handleAddTask(e) {
        e.preventDefault();

        if (taskInput === '') {
            alert('Por favor, digite uma tarefa.');
            return;
        }

        if (edit?.id) {
            handleUpdateTask();
            return;
        }

        await addDoc(collection(db, "tasks"), {
            task: taskInput,
            createdAt: new Date(),
            userUID: user?.uid
        })
            .then(() => {
                setTaskInput('');
            })
            .catch((error) => {
                alert('Erro ao adicionar tarefa: ' + error.message);
            })

    }

    async function handleCheckTask(id) {
        const docRef = doc(db, "tasks", id);

        await deleteDoc(docRef);
    }

    async function handleEditTask(item) {
        setTaskInput(item.task);
        setEdit(item);
    }

    async function handleUpdateTask() {
        const docRef = doc(db, "tasks", edit?.id);

        await updateDoc(docRef, {
            task: taskInput
        })
            .then(() => {
                setTaskInput('');
                setEdit({});
            })
            .catch((error) => {
                alert('Erro ao atualizar tarefa: ' + error.message);
            })
    }

    async function handleLogout() {
        await signOut(auth)
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <h1 className='text-center'>
                        <Icon.CardChecklist className='me-3' color='royalblue' size='38' />
                        ToDo List
                    </h1>

                    <div className="card shadow mt-5">
                        <div className="card-header text-center">
                            <h4>Lista de Tarefas</h4>
                        </div>
                        <div className="card-body">
                            <div className='input-group mb-3'>
                                <input type="text" id="taskInput" className="form-control" placeholder="Adicione uma nova tarefa..." value={taskInput} onChange={(e) => setTaskInput(e.target.value)} />

                                {
                                    Object.keys(edit).length > 0 ?
                                        (
                                            <button className="btn btn-warning" type="button" id="button-add" onClick={(e) => handleAddTask(e)}>
                                                <Icon.PlusCircle size={24} className='me-2'/> 
                                                 Update
                                            </button>
                                        ):
                                        (
                                            <button className="btn btn-primary" type="button" id="button-add" onClick={(e) => handleAddTask(e)}>
                                                <Icon.PlusCircle size={24} className='me-2' /> 
                                                 Add
                                            </button>
                                        )
                                }
                            </div>
                            <ul className="list-group">

                                {tasks.map((task) => (
                                    <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center">
                                        {task.task}
                                        <div>
                                            <button className="btn btn-warning btn-sm me-2" onClick={() => handleEditTask(task)}>
                                                <Icon.PencilSquare size={18} />
                                            </button>
                                            <button className="btn btn-success btn-sm me-2" onClick={() => handleCheckTask(task.id)}>
                                                <Icon.Check2Square size={18} />
                                            </button>
                                        </div>
                                    </li>
                                ))}

                            </ul>
                        </div>
                        <div className="card-footer text-center">
                            <button className="btn btn-secondary btn-sm" onClick={handleLogout}>
                                <Icon.DoorClosed size={18} className='me-2' />
                                  Sair
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Admin;