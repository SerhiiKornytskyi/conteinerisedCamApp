const LiveViewComponent = ({path} : {path: string}) => {

    if (!path) {
        return (
            <>
                no media
            </>
        )
    }

    return (
        // "liveView" 
        <>
            <img className="w-full h-100" src={path} alt="Live view" />
        </>
    );

}

export default LiveViewComponent;