type myShare = {
    children : React.ReactNode; // only used if there is only one children(basically, single prop) but,
                                //if we have to use multiple pro with children prop we define children as ({children}: PropsWithChildren)
}; 

export const Share = ({children}: myShare )=>{
    return(<div className="mycontent">
        {children}
        
    </div>);

}