import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Home from './Home'
import theme from '../../constants/theme'
import Image from './Image'
import ArrowLeft from './ArrowLeft'
import Mail from './Mail'
import Lock from './Lock'
import User from './User'
import Heart from './Heart'
import Plus from './Plus'
import Logout from './Logout'
import Edit from './Edit'
import Call from './Call'
import Camera from './Camera'
import Location from './Location'
import Video from './Video'
import Delete from './Delete'
import ThreeDots from './ThreeDots'
import Comment from './Comment'
import Share from './Share'
import Sent from './Sent'

const icons={
    Home:Home,
    image:Image,
    arrowLeft:ArrowLeft,
    mail:Mail,
    lock:Lock,
    user:User,
    heart:Heart,
    plus:Plus,
    logout:Logout,
    edit:Edit,
    call:Call,
    camera:Camera,
    location:Location,
    video:Video,
    delete:Delete,
    threeDots:ThreeDots,
    comment:Comment,
    share:Share,
    send:Sent

  }

const Icon = ({name,...props}) => {
    const IconComponent = icons[name];

  return (
    <IconComponent
           height={props.size || 24}
           width={props.size || 24}
           strokeWidth={props.strokeWidth ||1.9}
           color={theme.colors.textLight}
           {...props}
           />
  )
}

export default Icon;

const styles = StyleSheet.create({})