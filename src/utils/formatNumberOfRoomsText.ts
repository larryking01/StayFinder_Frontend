export const formatNumberOfRoomsText = ( numberOfRooms: number ) => {
    let roomsText = 'rooms'
    let renderedText = `${ numberOfRooms } ${ roomsText }`

    if(numberOfRooms === 1) {
        roomsText = 'room'
        renderedText = `${ numberOfRooms } ${ roomsText }`
        return renderedText
    }

    return renderedText
}


