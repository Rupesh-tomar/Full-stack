import StudentDetails from "../components/StudentDetails";
const Home = ()=>
{
    
    return (
        <>
        <div >This is Home Page</div>

        <StudentDetails Name="ABCD" Age="24"/>
        <StudentDetails Name="EFGH" Age="22"/>
        
        </>
    );
};

export default Home;