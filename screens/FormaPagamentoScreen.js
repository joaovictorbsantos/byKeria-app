import React from "react";
import { SafeAreaView, View, ScrollView, Image, Text, ImageBackground, TouchableOpacity } from "react-native";

export default function FormaPagamentoScreen({ navigation }) {
	return (
		<SafeAreaView 
			style={{
				flex: 1,
				backgroundColor: "#FFFFFF",
			}}>
			<ScrollView  
				style={{
					flex: 1,
					backgroundColor: "#FFFEEF",
					paddingBottom: 242,
					shadowColor: "#00000040",
					shadowOpacity: 0.3,
					shadowOffset: {
					    width: 0,
					    height: 4
					},
					shadowRadius: 4,
					elevation: 4,
				}}>
				<View 
					style={{
						alignSelf: "stretch",
						alignItems: "flex-end",
						backgroundColor: "#F1EB41",
						paddingVertical: 2,
						paddingRight: 25,
					}}>
					<TouchableOpacity onPress={() => navigation.navigate('Perfil')}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/tz0omrgi_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={{
								width: 70,
								height: 21,
							}}
						/>
					</TouchableOpacity>
				</View>
				<View 
					style={{
						alignSelf: "stretch",
						marginBottom: 40,
					}}>
					<View 
						style={{
							flexDirection: "row",
							alignItems: "center",
							backgroundColor: "#F1F130",
							borderTopRightRadius: 6,
							paddingVertical: 9,
						}}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/xbxsd85h_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={{
								width: 32,
								height: 32,
								marginHorizontal: 16,
							}}
						/>
						<Text 
							style={{
								color: "#2C2C2C",
								fontSize: 30,
							}}>
							{"byKeria"}
						</Text>
					</View>
					<View 
						style={{
							backgroundColor: "#F1F130",
							borderRadius: 20,
							paddingLeft: 6,
							marginHorizontal: 16,
							shadowColor: "#00000040",
							shadowOpacity: 0.3,
							shadowOffset: {
							    width: 0,
							    height: 4
							},
							shadowRadius: 4,
							elevation: 4,
						}}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/98buuehx_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={{
								borderRadius: 20,
								width: 158,
								height: 111,
							}}
						/>
						<View 
							style={{
								position: "absolute",
								bottom: 33,
								right: 0,
								left: 0,
								alignItems: "center",
							}}>
							<Text 
								style={{
									color: "#000000",
									fontSize: 20,
									fontWeight: "bold",
								}}>
								{"Métodos de pagamento"}
							</Text>
						</View>
					</View>
				</View>
				<TouchableOpacity 
					onPress={() => navigation.navigate('AdicionarCartao')}
					style={{
						alignSelf: "stretch",
						flexDirection: "row",
						justifyContent: "space-between",
						backgroundColor: "#F1EB41",
						borderRadius: 15,
						marginBottom: 19,
						marginHorizontal: 16,
						shadowColor: "#00000040",
						shadowOpacity: 0.3,
						shadowOffset: {
						    width: 0,
						    height: 4
						},
						shadowRadius: 4,
						elevation: 4,
					}}>
					<View 
						style={{
							marginLeft: 5,
						}}>
						<ImageBackground 
							source={{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/js6wfhlw_expires_30_days.png"}} 
							resizeMode = {'stretch'}
							imageStyle={{borderRadius: 15,}}
							style={{
								alignSelf: "flex-start",
								paddingVertical: 25,
								paddingLeft: 10,
								paddingRight: 116,
							}}
							>
							<View 
								style={{
									alignSelf: "flex-start",
									flexDirection: "row",
									alignItems: "center",
									marginBottom: 48,
								}}>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/stlulmzd_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={{
										borderRadius: 15,
										width: 57,
										height: 38,
										marginRight: 2,
									}}
								/>
								<Text 
									style={{
										color: "#000000",
										fontSize: 20,
										fontWeight: "bold",
									}}>
									{"5588"}
								</Text>
							</View>
							<Image
								source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/xvefezf2_expires_30_days.png"}} 
								resizeMode = {"stretch"}
								style={{
									borderRadius: 15,
									width: 24,
									height: 24,
								}}
							/>
						</ImageBackground>
						<Text 
							style={{
								position: "absolute",
								bottom: 27,
								left: 49,
								color: "#000000",
								fontSize: 18,
							}}>
							{"Ad. cartão de crédito/débito"}
						</Text>
					</View>
					<View 
						style={{
							marginTop: 34,
							marginRight: 16,
						}}>
						<Image
							source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/zCAx4fVcGh/hy636lru_expires_30_days.png"}} 
							resizeMode = {"stretch"}
							style={{
								width: 24,
								height: 24,
							}}
						/>
					</View>
				</TouchableOpacity>
			</ScrollView>
		</SafeAreaView>
	);
}
