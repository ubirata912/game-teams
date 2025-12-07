import { TouchableOpacity } from "react-native"
import styled from "styled-components/native"


export type ButtonIconTypeProps = 'PRIMARY' | 'SECONDARY'

type Props = {
  type: ButtonIconTypeProps
}



export const Container = styled(TouchableOpacity)`
  width: 56px;
  height: 56px;

  justify-content: center;
  align-items: center;

  margin-left: 12px;
  

`
