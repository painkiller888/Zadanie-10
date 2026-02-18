import { WIN_PATTERNS } from "../components/constants/win-patterns"
function checkWin (field, currentPlayer) {
 return WIN_PATTERNS.some((winPattern) => {
   return winPattern.every((cellIndex) => field[cellIndex] === currentPlayer);
 })
}
export default checkWin