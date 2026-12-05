import React, { useEffect, useState } from 'react'
import { deleteFav, getFavs } from '../../../../api/modules/favs.js'
import { toast } from 'react-toastify';
import noData from "../../../../assets/images/no-data.png"
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import noDataModel from "../../../../assets/images/no-data.png"
import Header from '../../../SharedComponents/Components/Header/Header.jsx';
import logo from "../../../../assets/images/categoryImg.png"
export default function FavList() {

  const [favs, setFavs] = useState([])
   const [show, setShow] = useState(false);
   const [isLoading, setIsLoading] = useState(false);
   const [item, setItem] = useState({});

 async function getFavourites(){
  
  try {
   setIsLoading(true)
     let response = await getFavs();
 setIsLoading(false)
 console.log(response.data.data)
     setFavs(response.data.data)
  } catch (error) {
    console.log(error)
  }
    
  }
 async function deleteFromFav(id){
  
  try {
         setIsLoading(true)
     await deleteFav(id);
        setIsLoading(false)
     toast.success(`successfully deleted ${item.recipe.name}`)
     getFavourites()
     setShow(false)
  } catch (error) {
    console.log(error)
  }
    
  }

function showModel(fav){
  console.log(fav)
  setItem(fav)
  setShow(true)
}

  useEffect(() => {
  getFavourites();
  }, [])
  
  return (
    <div>
      <div className="favs-container">
       <div className="header-container">
         <Header title = "favourits Items" desc="You can now add your items that any user can order it from the Application and you can edit" imgUrl={logo}/>
       </div>
            <div className="delete-model">   
      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton className='border-0 '>
          
        </Modal.Header>
        <Modal.Body className='text-center p-3'>
          <img src={noDataModel} alt="" />
          <h5 className='pt-2'>Delete This item ?</h5>
          <p>are you sure you want to delete {item?.recipe?.name} ? if you are sure just click on delete it</p>
        </Modal.Body>
        <Modal.Footer className='border-0'>
      
        {isLoading?<Button variant="outline-danger" >
            <i className='fas fa-spin fa-spinner '></i> Deleting
          </Button>:  <Button variant="outline-danger" onClick={() => deleteFromFav(item?.id)}>
            Delete this item
          </Button>}
        </Modal.Footer>
      </Modal>
    </div>
        <div className="container">
      
        
        <div className="row p-4">
     {favs? <table class="table table-striped table-hover   ">
       <thead className='table-light'>
         <tr>
           <th className='p-3' scope="col">Id</th>
           <th className='p-3' scope="col">Name</th>
           <th className='p-3' scope="col">Image</th>
           <th className='p-3' scope="col">Price</th>
           <th className='p-3' scope="col">Description</th>
         
           <th className='text-center' scope="col">Actions</th>
         </tr>
       </thead>
       <tbody>
      {favs?.map((item)=>   <tr>
           <td>{item.id}</td>
           <td >{item?.recipe.name}</td>
    
           <td>{item?.recipe?.imagePath?<img className='table-img' src={`https://upskilling-egypt.com:3006/${item.recipe.imagePath}`} alt="" />:
           
           
           <img className='table-img' src={noData} alt="" />}</td>
     
           <td >{item.recipe.price}</td>
           <td >{item.recipe.description.slice(0,15)}</td>
           <td className='text-center' onClick={()=>showModel(item)} ><i className='fas  fa-heart main-color'></i></td>
           
           
      
           
         </tr>)}
     
       </tbody>
     </table>:""} 
            
      
        </div>
        </div>
      </div>
    </div>
  )
}
