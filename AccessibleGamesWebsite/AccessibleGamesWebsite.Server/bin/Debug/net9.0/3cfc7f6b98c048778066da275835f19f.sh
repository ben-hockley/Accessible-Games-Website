function list_child_processes () {
    local ppid=$1;
    local current_children=$(pgrep -P $ppid);
    local local_child;
    if [ $? -eq 0 ];
    then
        for current_child in $current_children
        do
          local_child=$current_child;
          list_child_processes $local_child;
          echo $local_child;
        done;
    else
      return 0;
    fi;
}

ps 53594;
while [ $? -eq 0 ];
do
  sleep 1;
  ps 53594 > /dev/null;
done;

for child in $(list_child_processes 53595);
do
  echo killing $child;
  kill -s KILL $child;
done;
rm /Users/williamhewston/UniCode/Y3/AccessibleGames/react-project/AccessibleGamesWebsite/AccessibleGamesWebsite.Server/bin/Debug/net9.0/3cfc7f6b98c048778066da275835f19f.sh;
